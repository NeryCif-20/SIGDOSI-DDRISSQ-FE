import { inject, Service } from '@angular/core';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { SaveUserContext } from '../types/user-types';
import { UserDialog } from '../components/user-dialog/user-dialog';

@Service()
export class UserDialogService {
  private readonly dialog = inject(HlmDialogService);

  public open(context: SaveUserContext) {
    this.dialog.open<void, SaveUserContext>(UserDialog, {
      context,
      contentClass: 'sm:max-w-2xl',
    });
  }
}
