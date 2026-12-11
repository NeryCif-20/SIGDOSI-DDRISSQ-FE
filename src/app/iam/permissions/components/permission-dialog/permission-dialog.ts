import { Component, computed, inject, linkedSignal } from '@angular/core';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { PermissionApiService } from '../../services/permission-api-service';
import {
  ManagePermissionContext,
  PERMISSION_ACTION_LABELS,
  PERMISSION_ACTION_OPTIONS,
  PermissionAction,
  PermissionData,
} from '../../types/permission-types';
import { form, required, FormRoot, FormField } from '@angular/forms/signals';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { permissionKeys } from '../../queries/permission-keys';
import { firstValueFrom, map } from 'rxjs';

const DEFAULT_DATA: PermissionData = {
  module: '',
  action: null,
};

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmFieldImports,
    HlmInputImports,
    HlmComboboxImports,
    HlmSpinnerImports,
    FormRoot,
    FormField,
  ],
  selector: 'sigdosi-permission-dialog',
  styles: ``,
  templateUrl: './permission-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class PermissionDialog {
  private readonly context = injectBrnDialogContext<ManagePermissionContext>();
  private readonly dialogRef = inject<BrnDialogRef<void>>(BrnDialogRef);
  private readonly permissionApiService = inject(PermissionApiService);
  private readonly queryClient = inject(QueryClient);

  protected readonly options = PERMISSION_ACTION_OPTIONS;

  protected readonly manageMutation = injectMutation(() => {
    const context = this.context;
    return {
      mutationFn: (data?: PermissionData) => {
        if (data === undefined && context.action === 'delete') {
          return firstValueFrom(this.permissionApiService.delete(context.permission.id));
        }
        return firstValueFrom(
          (context.action === 'create'
            ? this.permissionApiService.create(data!)
            : this.permissionApiService.update(context.permission.id, data!)
          ).pipe(map(() => void 0)),
        );
      },
      onSuccess: () => {
        this.queryClient.invalidateQueries({
          queryKey: permissionKeys.all,
        });
        this.dialogRef.close();
        toast.success(`Permiso ${this.resolveManagedText()} correctamente`);
      },
    };
  });

  private readonly permission = computed<PermissionData>(() => {
    const context = this.context;
    return context.action === 'create' ? { ...DEFAULT_DATA } : context.permission;
  });

  private readonly permissionModel = linkedSignal(() => this.permission());

  protected readonly header = computed(() => {
    switch (this.context.action) {
      case 'delete':
        return {
          title: '¿Estás seguro?',
          description:
            'Esta acción no se puede deshacer. Esto eliminará permanentemente el permiso.',
        };
      case 'create':
        return {
          title: 'Crea un permiso',
          description: 'Completa los campos del formulario para registrar la información.',
        };
      default:
        return {
          title: 'Actualiza el permiso',
          description: 'Edita los campos del formulario para registrar la información.',
        };
    }
  });

  protected readonly action = this.context.action;

  protected readonly isBusy = computed(
    () => this.manageMutation.isPending() || this.manageMutation.isSuccess(),
  );

  protected readonly permissionForm = form(
    this.permissionModel,
    (path) => {
      required(path.module, { message: 'El módulo es obligatorio' });
      required(path.action, { message: 'La acción es obligatoria' });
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
        return 'creado';
      case 'update':
        return 'actualizado';
      default:
        return 'eliminado';
    }
  }

  protected getActionLabel(action: PermissionAction) {
    return PERMISSION_ACTION_LABELS[action];
  }
}
