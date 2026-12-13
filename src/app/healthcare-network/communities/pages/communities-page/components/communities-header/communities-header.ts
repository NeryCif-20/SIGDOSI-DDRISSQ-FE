import { Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { PageHeader } from '../../../../../../shared/components/page-header/page-header';
import { CommunityDialog } from '../../../../components/community-dialog/community-dialog';
import { ManageCommunityContext } from '../../../../types/community-types';

@Component({
  imports: [HlmButtonImports, NgIcon, PageHeader],
  selector: 'sigdosi-communities-header',
  styles: ``,
  templateUrl: './communities-header.html',
  providers: [provideIcons({ lucidePlus })],
})
export class CommunitiesHeader {
  private readonly dialog = inject(HlmDialogService);

  protected openCreateDialog() {
    this.dialog.open<void, ManageCommunityContext>(CommunityDialog, {
      context: {
        action: 'create',
      },
      showCloseButton: false,
    });
  }
}
