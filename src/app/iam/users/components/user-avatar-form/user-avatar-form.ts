import { Component, computed, inject, input, signal } from '@angular/core';
import { UserAvatar } from '../user-avatar/user-avatar';
import {
  User,
  USER_AVATAR_MAX_SIZE,
  USER_AVATAR_MIME_TYPES,
  UserAvatarData,
} from '../../types/user-types';
import { FullNamePipe } from '../../pipes/full-name-pipe';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { FileInput } from '../../../../shared/components/file-input/file-input';
import { form, FormField, FormRoot, maxLength, minLength } from '@angular/forms/signals';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { UserApiService } from '../../services/user-api-service';
import { firstValueFrom } from 'rxjs';
import { BrnDialogRef } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { userKeys } from '../../queries/user-keys';
import { HlmTypographyImports } from '@spartan-ng/helm/typography';
import {
  fileMaxSize,
  fileNotEmpty,
  fileTypes,
} from '../../../../shared/validations/file-validator';

@Component({
  imports: [
    UserAvatar,
    FullNamePipe,
    HlmTypographyImports,
    HlmDialogImports,
    HlmSpinnerImports,
    HlmButtonImports,
    HlmFieldImports,
    HlmInputImports,
    FileInput,
    FormField,
    FormRoot,
  ],
  selector: 'sigdosi-user-avatar-form',
  styles: ``,
  templateUrl: './user-avatar-form.html',
})
export class UserAvatarForm {
  public readonly me = input.required<User>();

  private readonly dialogRef = inject<BrnDialogRef<void>>(BrnDialogRef);
  private readonly queryClient = inject(QueryClient);
  private readonly userApiService = inject(UserApiService);

  private readonly updateMutation = injectMutation(() => ({
    mutationFn: (data: UserAvatarData) => firstValueFrom(this.userApiService.updateAvatar(data)),
    onSuccess: () => {
      this.dialogRef.close();
      this.queryClient.invalidateQueries({ queryKey: userKeys.all });
      toast.success('Avatar actualizado correctamente');
    },
  }));

  protected readonly deleteMutation = injectMutation(() => ({
    mutationFn: () => firstValueFrom(this.userApiService.deleteAvatar()),
    onSuccess: () => {
      this.dialogRef.close();
      this.queryClient.invalidateQueries({ queryKey: userKeys.all });
      toast.success('Avatar eliminado correctamente');
    },
  }));

  protected readonly fileAccept = USER_AVATAR_MIME_TYPES.join(',');

  private readonly avatarModel = signal({ files: [] as File[] });

  protected readonly isBusy = computed(
    () => this.deleteMutation.isPending() || this.deleteMutation.isSuccess(),
  );

  protected readonly avatarForm = form(
    this.avatarModel,
    (path) => {
      minLength(path.files, 1, { message: 'El avatar es obligatorio' });
      maxLength(path.files, 1, { message: 'Solo se permite un avatar' });
      fileNotEmpty(path.files);
      fileTypes(path.files, USER_AVATAR_MIME_TYPES);
      fileMaxSize(path.files, USER_AVATAR_MAX_SIZE);
    },
    {
      submission: {
        action: async (form) => {
          await this.updateMutation.mutateAsync({ avatar: form().value().files[0] });
        },
      },
    },
  );
}
