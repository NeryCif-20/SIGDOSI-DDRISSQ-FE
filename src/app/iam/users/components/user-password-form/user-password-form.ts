import { Component, inject, signal } from '@angular/core';
import { UserPasswordData } from '../../types/user-types';
import { form, FormField, FormRoot, pattern, required } from '@angular/forms/signals';
import { PASSWORD_PATTERN } from '../../../../shared/validations/patterns';
import { matchFields } from '../../../../shared/validations/match-fields-validator';
import { injectMutation } from '@tanstack/angular-query';
import { UserApiService } from '../../services/user-api-service';
import { firstValueFrom } from 'rxjs';
import { BrnDialogRef } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmTypographyImports } from '@spartan-ng/helm/typography';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { PasswordInput } from '../../../../shared/components/password-input/password-input';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmButtonImports } from '@spartan-ng/helm/button';

const DEFAULT_PASSWORD: UserPasswordData = {
  currentPassword: '',
  newPassword: '',
  confirmNewPassword: '',
};

@Component({
  imports: [
    HlmTypographyImports,
    HlmDialogImports,
    HlmFieldImports,
    HlmSpinnerImports,
    FormRoot,
    FormField,
    PasswordInput,
    HlmButtonImports,
  ],
  selector: 'sigdosi-user-password-form',
  styles: ``,
  templateUrl: './user-password-form.html',
})
export class UserPasswordForm {
  private readonly dialogRef = inject<BrnDialogRef<void>>(BrnDialogRef);
  private readonly userApi = inject(UserApiService);

  private readonly passwordMutation = injectMutation(() => ({
    mutationFn: (data: UserPasswordData) => firstValueFrom(this.userApi.updatePassword(data)),
    onSuccess: () => {
      this.dialogRef.close();
      toast.success('contraseña actualizada correctamente');
    },
  }));

  private readonly passwordModel = signal<UserPasswordData>(DEFAULT_PASSWORD);

  protected readonly passwordForm = form(
    this.passwordModel,
    (path) => {
      required(path.currentPassword, { message: 'La contraseña actual es obligatoria' });
      required(path.newPassword, { message: 'La nueva contraseña es obligatoria' });
      pattern(path.newPassword, PASSWORD_PATTERN, {
        message: 'Mínimo 8 caracteres, con mayúscula, minúscula, número y símbolo.',
      });
      matchFields(path.confirmNewPassword, path.newPassword, {
        message: 'Las contraseñas deben coincidir',
      });
    },
    {
      submission: {
        action: async (form) => {
          await this.passwordMutation.mutateAsync(form().value());
        },
      },
    },
  );
}
