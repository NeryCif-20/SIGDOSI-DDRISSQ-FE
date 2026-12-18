import { Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { PageHeader } from '../../../../../../../shared/components/page-header/page-header';
import { BuildingMaterialDialog } from '../../../../components/building-material-dialog/building-material-dialog';
import { ManageBuildingMaterialContext } from '../../../../types/building-material-types';

@Component({
  imports: [HlmButtonImports, NgIcon, PageHeader],
  selector: 'sigdosi-building-materials-header',
  styles: ``,
  templateUrl: './building-materials-header.html',
  providers: [provideIcons({ lucidePlus })],
})
export class BuildingMaterialsHeader {
  private readonly dialog = inject(HlmDialogService);

  protected openCreateDialog() {
    this.dialog.open<void, ManageBuildingMaterialContext>(BuildingMaterialDialog, {
      context: {
        action: 'create',
      },
      showCloseButton: false,
    });
  }
}
