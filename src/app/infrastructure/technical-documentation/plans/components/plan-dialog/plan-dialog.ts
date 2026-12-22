import { Component, computed, inject, linkedSignal } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  max,
  min,
  maxLength,
  minLength,
  required,
} from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmTextareaImports } from '@spartan-ng/helm/textarea';
import { injectMutation, injectQuery, QueryClient } from '@tanstack/angular-query';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { firstValueFrom, map } from 'rxjs';
import { AttachmentItem } from '../../../../../shared/components/attachment-item/attachment-item';
import { FileInput } from '../../../../../shared/components/file-input/file-input';
import { NumberInput } from '../../../../../shared/components/number-input/number-input';
import {
  fileMaxSize,
  fileNotEmpty,
  fileTypes,
} from '../../../../../shared/validations/file-validator';
import { injectPlanTypeQueries } from '../../../plan-types/queries/inject-plan-type-queries';
import { planKeys } from '../../queries/plan-keys';
import { PlanApiService } from '../../services/plan-api-service';
import {
  ManagePlanContext,
  PLAN_FILE_MAX_SIZE,
  PLAN_FILE_MIME_TYPES,
  PLAN_MAX_VERSION,
  PlanData,
} from '../../types/plan-types';
import { toPlanData, toPlanPayload } from '../../utils/plan-util';

const DEFAULT_PLAN: PlanData = {
  type: '',
  files: [],
  version: null,
  notes: '',
};

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmComboboxImports,
    HlmFieldImports,
    HlmScrollAreaImports,
    HlmSpinnerImports,
    HlmTextareaImports,
    NgScrollbarModule,
    FormRoot,
    FormField,
    FileInput,
    NumberInput,
    AttachmentItem,
  ],
  selector: 'sigdosi-plan-dialog',
  styles: ``,
  templateUrl: './plan-dialog.html',
  host: {
    class: 'flex flex-col gap-4 min-w-0',
  },
})
export class PlanDialog {
  private readonly context = injectBrnDialogContext<ManagePlanContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly planApiService = inject(PlanApiService);
  private readonly planTypeQueries = injectPlanTypeQueries();
  private readonly queryClient = inject(QueryClient);

  protected readonly fileAccept = PLAN_FILE_MIME_TYPES.join(',');

  protected readonly planTypeQuery = injectQuery(() => this.planTypeQueries.lists());

  protected readonly planTypeOptions = computed(() =>
    (this.planTypeQuery.data()?.content ?? []).map(({ id: value, code, name }) => ({
      value,
      label: `${code} - ${name}`,
    })),
  );

  protected readonly getPlanTypeLabel = (value: string) =>
    this.planTypeOptions().find((option) => option.value === value)?.label ?? '';

  protected readonly action = this.context.action;

  protected readonly currentPath = computed(() => {
    const context = this.context;
    return context.action === 'update' ? context.plan.path : undefined;
  });

  protected readonly header = computed(() => {
    switch (this.context.action) {
      case 'delete':
        return {
          title: '¿Estás seguro?',
          description:
            'Esta acción no se puede deshacer. Esto eliminará permanentemente el plano y su archivo.',
        };
      case 'create':
        return {
          title: 'Agrega un plano al establecimiento',
          description: 'Completa los campos del formulario para registrar la información.',
        };
      default:
        return {
          title: 'Actualiza el plano del establecimiento',
          description: 'Edita los campos del formulario para registrar la información.',
        };
    }
  });

  private readonly plan = computed<PlanData>(() => {
    const context = this.context;
    return context.action === 'create' ? { ...DEFAULT_PLAN } : toPlanData(context.plan);
  });

  private readonly planModel = linkedSignal(() => this.plan());

  protected readonly manageMutation = injectMutation(() => {
    const context = this.context;
    return {
      mutationFn: (data: PlanData | null) => {
        if (context.action === 'delete') {
          return firstValueFrom(
            this.planApiService.delete(context.healthFacilityId, context.plan.id),
          );
        }
        const payload = toPlanPayload(data ?? this.planModel(), context.action === 'update');
        return firstValueFrom(
          (context.action === 'create'
            ? this.planApiService.create(context.healthFacilityId, payload)
            : this.planApiService.update(context.healthFacilityId, context.plan.id, payload)
          ).pipe(map(() => void 0)),
        );
      },
      onSuccess: () => {
        this.queryClient.invalidateQueries({
          queryKey: planKeys.healthFacility(context.healthFacilityId),
        });
        this.dialogRef.close();
        toast.success(`Plano ${this.resolveManagedText()} correctamente`);
      },
    };
  });

  protected readonly isBusy = computed(
    () => this.manageMutation.isPending() || this.manageMutation.isSuccess(),
  );

  protected readonly planForm = form(
    this.planModel,
    (path) => {
      required(path.type, { message: 'El tipo de plano es obligatorio' });
      required(path.version, { message: 'La versión es obligatoria' });
      min(path.version, 1, { message: 'La versión debe ser un número positivo' });
      max(path.version, PLAN_MAX_VERSION, {
        message: `La versión no puede ser mayor a ${PLAN_MAX_VERSION}`,
      });
      if (this.context.action === 'create') {
        minLength(path.files, 1, { message: 'El archivo es obligatorio' });
      }
      maxLength(path.files, 1, { message: 'Solo se permite un archivo' });
      fileNotEmpty(path.files);
      fileTypes(path.files, PLAN_FILE_MIME_TYPES);
      fileMaxSize(path.files, PLAN_FILE_MAX_SIZE);
    },
    {
      submission: {
        action: async (form) => {
          await this.manageMutation.mutateAsync(form().value());
        },
      },
    },
  );

  private resolveManagedText() {
    switch (this.context.action) {
      case 'create':
        return 'agregado';
      case 'update':
        return 'actualizado';
      default:
        return 'eliminado';
    }
  }
}
