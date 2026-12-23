import { Component, inject, input, linkedSignal } from '@angular/core';
import { User, UserData } from '../../types/user-types';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { UserApiService } from '../../services/user-api-service';
import { toUserData, userDataSchema } from '../../utils/user-util';
import { firstValueFrom } from 'rxjs';
import { form, apply, FormRoot, FormField } from '@angular/forms/signals';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmTypographyImports } from '@spartan-ng/helm/typography';
import { BrnDialogRef } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { userKeys } from '../../queries/user-keys';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';

@Component({
  imports: [
    HlmTypographyImports,
    NgScrollbarModule,
    HlmScrollAreaImports,
    HlmFieldImports,
    HlmInputImports,
    HlmButtonImports,
    HlmSpinnerImports,
    HlmDialogImports,
    NgxMaskDirective,
    FormRoot,
    FormField,
  ],
  selector: 'sigdosi-edit-profile-form',
  styles: ``,
  templateUrl: './edit-profile-form.html',
  providers: [provideNgxMask()],
})
export class EditProfileForm {
  private readonly dialogRef = inject<BrnDialogRef<void>>(BrnDialogRef);

  public readonly me = input.required<User>();

  private readonly queryClient = inject(QueryClient);
  private readonly userApiService = inject(UserApiService);

  private readonly saveMutation = injectMutation(() => ({
    mutationFn: (data: UserData) => firstValueFrom(this.userApiService.updateProfile(data)),
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: userKeys.all });
      this.dialogRef.close();
      toast.success('Perfil actualizado correctamente');
    },
  }));

  private readonly userModel = linkedSignal(() => toUserData(this.me()));

  protected readonly userForm = form(
    this.userModel,
    (path) => {
      apply(path, userDataSchema);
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
