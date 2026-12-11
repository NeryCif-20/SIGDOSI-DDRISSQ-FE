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
import { HealthFacilityTypeApiService } from '../../services/health-facility-type-api-service';
import {
  HealthFacilityTypeData,
  ManageHealthFacilityTypeContext,
} from '../../types/health-facility-type-types';
import { healthFacilityTypeKeys } from '../../queries/health-facility-type-keys';
import { toHealthFacilityTypeData } from '../../utils/health-facility-type-util';

const DEFAULT_HEALTH_FACILITY_TYPE: HealthFacilityTypeData = {
  code: '',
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
  selector: 'sigdosi-health-facility-type-dialog',
  styles: ``,
  templateUrl: './health-facility-type-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class HealthFacilityTypeDialog {
  private readonly context = injectBrnDialogContext<ManageHealthFacilityTypeContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly healthFacilityTypeApiService = inject(HealthFacilityTypeApiService);
  private readonly queryClient = inject(QueryClient);

  protected readonly action = this.context.action;

  protected readonly header =
    this.context.action === 'create'
      ? {
          title: 'Agrega un tipo de establecimiento',
          description: 'Completa los campos del formulario para registrar la información.',
        }
      : {
          title: 'Actualiza el tipo de establecimiento',
          description: 'Edita los campos del formulario para registrar la información.',
        };

  protected readonly saveMutation = injectMutation(() => ({
    mutationFn: (data: HealthFacilityTypeData) => {
      const context = this.context;
      return firstValueFrom(
        context.action === 'create'
          ? this.healthFacilityTypeApiService.create(data)
          : this.healthFacilityTypeApiService.update(context.healthFacilityType.id, data),
      );
    },
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: healthFacilityTypeKeys.all });
      this.dialogRef.close();
      toast.success(
        `Tipo de establecimiento ${this.action === 'create' ? 'creado' : 'actualizado'} correctamente`,
      );
    },
  }));

  private readonly healthFacilityType = computed<HealthFacilityTypeData>(() => {
    const context = this.context;
    return context.action === 'create'
      ? { ...DEFAULT_HEALTH_FACILITY_TYPE }
      : toHealthFacilityTypeData(context.healthFacilityType);
  });

  private readonly healthFacilityTypeModel = linkedSignal(() => this.healthFacilityType());

  protected readonly healthFacilityTypeForm = form(
    this.healthFacilityTypeModel,
    (path) => {
      required(path.code, { message: 'El código es obligatorio' });
      maxLength(path.code, 10, { message: 'El código no debe superar los 10 caracteres' });
      required(path.name, { message: 'El nombre es obligatorio' });
      maxLength(path.name, 25, { message: 'El nombre no debe superar los 25 caracteres' });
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
