import { Component, computed, inject, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, required } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmTextarea } from '@spartan-ng/helm/textarea';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { PlanTypeApiService } from '../../services/plan-type-api-service';
import { PlanTypeData, ManagePlanTypeContext } from '../../types/plan-type-types';
import { planTypeKeys } from '../../queries/plan-type-keys';
import { toPlanTypeData } from '../../utils/plan-type-util';

const DEFAULT_PLAN_TYPE: PlanTypeData = {
  code: '',
  name: '',
  description: '',
};

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmFieldImports,
    HlmInputImports,
    HlmSpinnerImports,
    HlmTextarea,
    FormRoot,
    FormField,
  ],
  selector: 'sigdosi-plan-type-dialog',
  templateUrl: './plan-type-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class PlanTypeDialog {
  private readonly context = injectBrnDialogContext<ManagePlanTypeContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly planTypeApiService = inject(PlanTypeApiService);
  private readonly queryClient = inject(QueryClient);

  protected readonly action = this.context.action;

  protected readonly header =
    this.context.action === 'create'
      ? {
          title: 'Agrega un tipo de plano',
          description: 'Completa los campos del formulario para registrar la información.',
        }
      : {
          title: 'Actualiza el tipo de plano',
          description: 'Edita los campos del formulario para registrar la información.',
        };

  protected readonly saveMutation = injectMutation(() => ({
    mutationFn: (data: PlanTypeData) => {
      const context = this.context;
      return firstValueFrom(
        context.action === 'create'
          ? this.planTypeApiService.create(data)
          : this.planTypeApiService.update(context.planType.id, data),
      );
    },
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: planTypeKeys.all });
      this.dialogRef.close();
      toast.success(
        `Tipo de plano ${this.action === 'create' ? 'creado' : 'actualizado'} correctamente`,
      );
    },
  }));

  private readonly planType = computed<PlanTypeData>(() => {
    const context = this.context;
    return context.action === 'create'
      ? { ...DEFAULT_PLAN_TYPE }
      : toPlanTypeData(context.planType);
  });

  private readonly planTypeModel = linkedSignal(() => this.planType());

  protected readonly planTypeForm = form(
    this.planTypeModel,
    (path) => {
      required(path.code, { message: 'El código es obligatorio' });
      maxLength(path.code, 10, { message: 'El código no debe superar los 10 caracteres' });
      required(path.name, { message: 'El nombre es obligatorio' });
      maxLength(path.name, 35, { message: 'El nombre no debe superar los 35 caracteres' });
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
