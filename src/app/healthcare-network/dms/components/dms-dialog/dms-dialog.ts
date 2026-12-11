import { Component, computed, inject, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, required } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { DmsApiService } from '../../services/dms-api-service';
import { DmsData, ManageDmsContext } from '../../types/dms-types';
import { dmsKeys } from '../../queries/dms-keys';

const DEFAULT_DMS: DmsData = {
  name: '',
};

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmFieldImports,
    HlmInputImports,
    HlmSpinnerImports,
    FormRoot,
    FormField,
  ],
  selector: 'sigdosi-dms-dialog',
  styles: ``,
  templateUrl: './dms-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class DmsDialog {
  private readonly context = injectBrnDialogContext<ManageDmsContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly dmsApiService = inject(DmsApiService);
  private readonly queryClient = inject(QueryClient);

  protected readonly action = this.context.action;

  protected readonly header =
    this.context.action === 'create'
      ? {
          title: 'Agrega una DMS',
          description: 'Completa los campos del formulario para registrar la información.',
        }
      : {
          title: 'Actualiza la DMS',
          description: 'Edita los campos del formulario para registrar la información.',
        };

  protected readonly saveMutation = injectMutation(() => ({
    mutationFn: (data: DmsData) => {
      const context = this.context;
      return firstValueFrom(
        context.action === 'create'
          ? this.dmsApiService.create(data)
          : this.dmsApiService.update(context.dms.id, data),
      );
    },
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: dmsKeys.all });
      this.dialogRef.close();
      toast.success(`DMS ${this.action === 'create' ? 'creada' : 'actualizada'} correctamente`);
    },
  }));

  private readonly dms = computed<DmsData>(() => {
    const context = this.context;
    return context.action === 'create' ? { ...DEFAULT_DMS } : context.dms;
  });

  private readonly dmsModel = linkedSignal(() => this.dms());

  protected readonly dmsForm = form(
    this.dmsModel,
    (path) => {
      required(path.name, { message: 'El nombre es obligatorio' });
      maxLength(path.name, 50, { message: 'El nombre no debe superar los 50 caracteres' });
    },
    {
      submission: {
        action: async (form) => {
          await this.saveMutation.mutateAsync(form().value());
        },
      },
    },
  );
}
