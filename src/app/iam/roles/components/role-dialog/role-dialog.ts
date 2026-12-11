import { Component, computed, inject, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, required } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { ManageRoleContext, RoleData } from '../../types/role-types';
import { RoleApiService } from '../../services/role-api-service';
import { firstValueFrom, map } from 'rxjs';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmTextarea } from '@spartan-ng/helm/textarea';
import { PermissionSelector } from '../../../permissions/components/permission-selector/permission-selector';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { toRoleData } from '../../utils/role-util';
import { roleKeys } from '../../queries/role-keys';

const DEFAULT_DATA: RoleData = {
  name: '',
  description: '',
  permissions: [],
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
    HlmTextarea,
    PermissionSelector,
  ],
  selector: 'sigdosi-role-dialog',
  styles: ``,
  templateUrl: './role-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class RoleDialog {
  private readonly context = injectBrnDialogContext<ManageRoleContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly roleApiService = inject(RoleApiService);
  private readonly queryClient = inject(QueryClient);

  protected readonly manageMutation = injectMutation(() => {
    const context = this.context;
    return {
      mutationFn: (data?: RoleData) => {
        if (data === undefined && context.action === 'delete') {
          return firstValueFrom(this.roleApiService.delete(context.role.id));
        }
        return firstValueFrom(
          (context.action === 'create'
            ? this.roleApiService.create(data!)
            : this.roleApiService.update(context.role.id, data!)
          ).pipe(map(() => void 0)),
        );
      },
      onSuccess: () => {
        this.queryClient.invalidateQueries({
          queryKey: roleKeys.all,
        });
        this.dialogRef.close();
        toast.success(`Rol ${this.resolveManagedText()} correctamente`);
      },
    };
  });

  private readonly role = computed(() => {
    const context = this.context;
    return context.action === 'create' ? { ...DEFAULT_DATA } : toRoleData(context.role);
  });

  private readonly roleModel = linkedSignal(() => this.role());

  protected readonly header = computed(() => {
    switch (this.context.action) {
      case 'delete':
        return {
          title: '¿Estás seguro?',
          description: 'Esta acción no se puede deshacer. Esto eliminará permanentemente el rol.',
        };
      case 'create':
        return {
          title: 'Agrega un rol',
          description: 'Completa los campos del formulario para registrar la información.',
        };
      default:
        return {
          title: 'Actualiza el rol',
          description: 'Edita los campos del formulario para registrar la información.',
        };
    }
  });

  protected readonly action = this.context.action;

  protected readonly isBusy = computed(
    () => this.manageMutation.isPending() || this.manageMutation.isSuccess(),
  );

  protected readonly roleForm = form(
    this.roleModel,
    (path) => {
      required(path.name, { message: 'El nombre es obligatorio' });
      maxLength(path.name, 30, { message: 'El nombre no debe superar los 30 caracteres' });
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

  protected onSelectedIdsChange(permissions: string[]) {
    this.roleModel.update((value) => ({
      ...value,
      permissions,
    }));
  }
}
