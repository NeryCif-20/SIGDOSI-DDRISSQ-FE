import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil, lucideTrash } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { RoleDialog } from '../../../../components/role-dialog/role-dialog';
import { ManageRoleContext, Role } from '../../../../types/role-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-roles-options-cell',
  styles: ``,
  templateUrl: './roles-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil, lucideTrash })],
})
export class RolesOptionsCell {
  public readonly role = input.required<Role>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManageRoleContext>(RoleDialog, {
      context: {
        action: 'update',
        role: this.role(),
      },
      showCloseButton: false,
    });
  }

  protected openDeleteDialog() {
    this.dialog.open<void, ManageRoleContext>(RoleDialog, {
      context: {
        action: 'delete',
        role: this.role(),
      },
      showCloseButton: false,
    });
  }
}
