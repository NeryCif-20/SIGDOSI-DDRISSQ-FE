import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { RissDialog } from '../../../../components/riss-dialog/riss-dialog';
import { Riss, ManageRissContext } from '../../../../types/riss-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-riss-options-cell',
  styles: ``,
  templateUrl: './riss-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil })],
})
export class RissOptionsCell {
  public readonly riss = input.required<Riss>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManageRissContext>(RissDialog, {
      context: {
        action: 'update',
        riss: this.riss(),
      },
      showCloseButton: false,
    });
  }
}
