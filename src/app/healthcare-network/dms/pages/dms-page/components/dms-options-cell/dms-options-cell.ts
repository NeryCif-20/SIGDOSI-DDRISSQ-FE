import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { DmsDialog } from '../../../../components/dms-dialog/dms-dialog';
import { Dms, ManageDmsContext } from '../../../../types/dms-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-dms-options-cell',
  styles: ``,
  templateUrl: './dms-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil })],
})
export class DmsOptionsCell {
  public readonly dms = input.required<Dms>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManageDmsContext>(DmsDialog, {
      context: {
        action: 'update',
        dms: this.dms(),
      },
      showCloseButton: false,
    });
  }
}
