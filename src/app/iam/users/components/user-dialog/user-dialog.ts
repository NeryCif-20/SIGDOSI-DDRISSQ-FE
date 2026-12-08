import { Component, computed, inject } from '@angular/core';
import { injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { AuthService } from '../../../auth/services/auth-service';
import { SaveUserContext } from '../../types/user-types';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { EditProfileForm } from '../edit-profile-form/edit-profile-form';
import { SaveUserForm } from '../save-user-form/save-user-form';
import { UserAvatarForm } from '../user-avatar-form/user-avatar-form';
import { UserPasswordForm } from '../user-password-form/user-password-form';

@Component({
  imports: [HlmTabsImports, EditProfileForm, SaveUserForm, UserAvatarForm, UserPasswordForm],
  selector: 'sigdosi-user-dialog',
  styles: ``,
  templateUrl: './user-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class UserDialog {
  private readonly context = injectBrnDialogContext<SaveUserContext>();
  private readonly authService = inject(AuthService);

  protected readonly user = this.resolveUser();

  protected readonly isOwn = computed(
    () => this.context.action === 'update' && this.context.user.id === this.authService.user()!.id,
  );

  private resolveUser() {
    const context = this.context;
    return context.action === 'create' ? null : context.user;
  }
}
