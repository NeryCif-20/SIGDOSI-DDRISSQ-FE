import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil, lucideTrash } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { PermissionDialog } from '../../../../components/permission-dialog/permission-dialog';
import { ManagePermissionContext, Permission } from '../../../../types/permission-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-permissions-options-cell',
  styles: ``,
  templateUrl: './permissions-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil, lucideTrash })],
})
export class PermissionsOptionsCell {
  public readonly permission = input.required<Permission>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManagePermissionContext>(PermissionDialog, {
      context: {
        action: 'update',
        permission: this.permission(),
      },
      showCloseButton: false,
    });
  }

  protected openDeleteDialog() {
    this.dialog.open(PermissionDialog, {
      context: {
        action: 'delete',
        permission: this.permission(),
      },
      contentClass: 'sm:max-w-sm',
      showCloseButton: false,
    });
  }
}
