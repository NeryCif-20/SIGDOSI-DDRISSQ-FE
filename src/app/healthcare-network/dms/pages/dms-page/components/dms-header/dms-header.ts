import { Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { PageHeader } from '../../../../../../shared/components/page-header/page-header';
import { DmsDialog } from '../../../../components/dms-dialog/dms-dialog';
import { ManageDmsContext } from '../../../../types/dms-types';

@Component({
  imports: [HlmButtonImports, NgIcon, PageHeader],
  selector: 'sigdosi-dms-header',
  styles: ``,
  templateUrl: './dms-header.html',
  providers: [provideIcons({ lucidePlus })],
})
export class DmsHeader {
  private readonly dialog = inject(HlmDialogService);

  protected openCreateDialog() {
    this.dialog.open<void, ManageDmsContext>(DmsDialog, {
      context: {
        action: 'create',
      },
      showCloseButton: false,
    });
  }
}
