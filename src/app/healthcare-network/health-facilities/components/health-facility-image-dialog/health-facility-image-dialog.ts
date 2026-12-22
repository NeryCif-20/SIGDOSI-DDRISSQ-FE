import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, minLength } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { catchError, firstValueFrom, from, map, mergeMap, of, toArray } from 'rxjs';
import { FileInput } from '../../../../shared/components/file-input/file-input';
import {
  fileMaxSize,
  fileNotEmpty,
  fileTypes,
} from '../../../../shared/validations/file-validator';
import { healthFacilityImageKeys } from '../../queries/health-facility-image-keys';
import { HealthFacilityImageApiService } from '../../services/health-facility-image-api-service';
import {
  HEALTH_FACILITY_IMAGE_MAX_SIZE,
  HEALTH_FACILITY_IMAGE_MIME_TYPES,
  HEALTH_FACILITY_IMAGES_PER_UPLOAD,
  HealthFacilityImagesData,
  HealthFacilityImageUploadResult,
  ManageHealthFacilityImagesContext,
} from '../../types/health-facility-image-types';

const UPLOAD_CONCURRENCY = 5;

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmFieldImports,
    HlmSpinnerImports,
    HlmScrollAreaImports,
    NgScrollbarModule,
    FormRoot,
    FormField,
    FileInput,
  ],
  selector: 'sigdosi-health-facility-image-dialog',
  styles: ``,
  templateUrl: './health-facility-image-dialog.html',
  host: {
    class: 'flex flex-col gap-4 min-w-0',
  },
})
export class HealthFacilityImageDialog {
  private readonly context = injectBrnDialogContext<ManageHealthFacilityImagesContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly queryClient = inject(QueryClient);
  private readonly healthFacilityImageApiService = inject(HealthFacilityImageApiService);

  protected readonly failedCount = signal(0);

  protected readonly fileAccept = HEALTH_FACILITY_IMAGE_MIME_TYPES.join(',');

  private readonly uploadMutation = injectMutation(() => ({
    mutationFn: (files: File[]) =>
      firstValueFrom(
        from(files).pipe(
          mergeMap(
            (file) =>
              this.healthFacilityImageApiService
                .create(this.context.healthFacilityId, { image: file })
                .pipe(
                  map((image): HealthFacilityImageUploadResult => ({ file, image })),
                  catchError(() => of<HealthFacilityImageUploadResult>({ file, image: null })),
                ),
            UPLOAD_CONCURRENCY,
          ),
          toArray(),
        ),
      ),
    onSuccess: (results: HealthFacilityImageUploadResult[]) => {
      if (results.some(({ image }) => image)) {
        this.queryClient.invalidateQueries({
          queryKey: healthFacilityImageKeys.list(this.context.healthFacilityId),
        });
      }
    },
  }));

  private readonly imagesModel = signal<HealthFacilityImagesData>({ images: [] });

  protected readonly imagesForm = form(
    this.imagesModel,
    (path) => {
      minLength(path.images, 1, { message: 'Selecciona al menos una imagen' });
      maxLength(path.images, HEALTH_FACILITY_IMAGES_PER_UPLOAD, {
        message: `Solo se permiten ${HEALTH_FACILITY_IMAGES_PER_UPLOAD} imágenes por carga`,
      });
      fileNotEmpty(path.images);
      fileTypes(path.images, HEALTH_FACILITY_IMAGE_MIME_TYPES);
      fileMaxSize(path.images, HEALTH_FACILITY_IMAGE_MAX_SIZE);
    },
    {
      submission: {
        action: async (form) => {
          const results = await this.uploadMutation.mutateAsync(form().value().images);
          const failed = results.filter(({ image }) => !image).map(({ file }) => file);
          const uploaded = results.length - failed.length;
          if (!failed.length) {
            this.dialogRef.close();
            toast.success(
              uploaded === 1
                ? 'Imagen cargada correctamente'
                : `${uploaded} imágenes cargadas correctamente`,
            );
            return;
          }
          this.imagesModel.set({ images: failed });
          this.failedCount.set(failed.length);
          if (uploaded) {
            toast.warning(`Se cargaron ${uploaded} de ${results.length} imágenes`);
          }
        },
      },
    },
  );
}
