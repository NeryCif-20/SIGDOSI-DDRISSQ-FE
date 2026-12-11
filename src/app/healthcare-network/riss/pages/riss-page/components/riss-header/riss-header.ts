import { Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { PageHeader } from '../../../../../../shared/components/page-header/page-header';
import { RissDialog } from '../../../../components/riss-dialog/riss-dialog';
import { ManageRissContext } from '../../../../types/riss-types';

@Component({
  imports: [HlmButtonImports, NgIcon, PageHeader],
  selector: 'sigdosi-riss-header',
  styles: ``,
  templateUrl: './riss-header.html',
  providers: [provideIcons({ lucidePlus })],
})
export class RissHeader {
  private readonly dialog = inject(HlmDialogService);

  protected openCreateDialog() {
    this.dialog.open<void, ManageRissContext>(RissDialog, {
      context: {
        action: 'create',
      },
      showCloseButton: false,
    });
  }
}
