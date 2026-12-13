import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { CommunityDialog } from '../../../../components/community-dialog/community-dialog';
import { Community, ManageCommunityContext } from '../../../../types/community-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-communities-options-cell',
  styles: ``,
  templateUrl: './communities-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil })],
})
export class CommunitiesOptionsCell {
  public readonly community = input.required<Community>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManageCommunityContext>(CommunityDialog, {
      context: {
        action: 'update',
        community: this.community(),
      },
      showCloseButton: false,
    });
  }
}
