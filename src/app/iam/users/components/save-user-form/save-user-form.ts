import { Component, computed, inject, linkedSignal } from '@angular/core';
import { SaveUserContext, SaveUserData, UserData } from '../../types/user-types';
import { UserApiService } from '../../services/user-api-service';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { toSaveUserData, userDataSchema } from '../../utils/user-util';
import {
  form,
  required,
  pattern,
  applyWhen,
  apply,
  FormRoot,
  FormField,
} from '@angular/forms/signals';
import { UUID_V7_PATTERN } from '../../../../shared/validations/patterns';
import { userKeys } from '../../queries/user-keys';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmScrollArea } from '@spartan-ng/helm/scroll-area';
import { NgScrollbarModule } from 'ngx-scrollbar';

const DEFAULT_USER: SaveUserData = {
  firstName: '',
  lastName: '',
  cui: '',
  phoneNumber: '',
  role: '',
  email: '',
  status: null,
};

@Component({
  imports: [
    HlmDialogImports,
    HlmFieldImports,
    HlmInputImports,
    HlmButtonImports,
    HlmSpinnerImports,
    FormRoot,
    FormField,
    NgScrollbarModule,
    HlmScrollArea,
  ],
  selector: 'sigdosi-save-user-form',
  styles: ``,
  templateUrl: './save-user-form.html',
})
export class SaveUserForm {
  private readonly dialogRef = inject<BrnDialogRef<void>>(BrnDialogRef);

  protected readonly context = injectBrnDialogContext<SaveUserContext>();

  private readonly queryClient = inject(QueryClient);
  private readonly userApiService = inject(UserApiService);

  private readonly user = computed(() => {
    const context = this.context;
    return context.action === 'update' ? context.user : null;
  });

  private readonly userModel = linkedSignal(() => {
    const user = this.user();
    return user === null ? { ...DEFAULT_USER } : toSaveUserData(user!);
  });

  private readonly saveMutation = injectMutation(() => ({
    mutationFn: (data: UserData) => {
      const context = this.context;
      if (context.action === 'create') {
        return firstValueFrom(this.userApiService.create(data));
      }
      return firstValueFrom(this.userApiService.update(context.user.id, data));
    },
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: userKeys.all });
      this.dialogRef.close();
      toast(`Usuario ${this.context.action === 'create' ? 'creado' : 'actualizado'} correctamente`);
    },
  }));

  protected readonly userForm = form(
    this.userModel,
    (path) => {
      const { action } = this.context;
      apply(path, userDataSchema);
      applyWhen(
        path,
        () => action === 'create',
        (schema) => {
          required(schema.role, { message: 'El rol es obligatorio' });
          pattern(schema.role, UUID_V7_PATTERN, { message: 'El rol debe tener un formato valido' });
        },
      );
      applyWhen(
        path,
        () => action === 'update',
        (schema) => {
          required(schema.status, { message: 'El estado es obligatorio' });
        },
      );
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
