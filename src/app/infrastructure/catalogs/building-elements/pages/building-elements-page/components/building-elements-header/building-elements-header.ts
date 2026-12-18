import { Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { PageHeader } from '../../../../../../../shared/components/page-header/page-header';
import { BuildingElementDialog } from '../../../../components/building-element-dialog/building-element-dialog';
import { ManageBuildingElementContext } from '../../../../types/building-element-types';

@Component({
  imports: [HlmButtonImports, NgIcon, PageHeader],
  selector: 'sigdosi-building-elements-header',
  styles: ``,
  templateUrl: './building-elements-header.html',
  providers: [provideIcons({ lucidePlus })],
})
export class BuildingElementsHeader {
  private readonly dialog = inject(HlmDialogService);

  protected openCreateDialog() {
    this.dialog.open<void, ManageBuildingElementContext>(BuildingElementDialog, {
      context: {
        action: 'create',
      },
      showCloseButton: false,
    });
  }
}
