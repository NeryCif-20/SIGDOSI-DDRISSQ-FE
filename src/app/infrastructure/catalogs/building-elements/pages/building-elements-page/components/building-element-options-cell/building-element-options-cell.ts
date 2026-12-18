import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { BuildingElementDialog } from '../../../../components/building-element-dialog/building-element-dialog';
import {
  BuildingElement,
  ManageBuildingElementContext,
} from '../../../../types/building-element-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-building-element-options-cell',
  styles: ``,
  templateUrl: './building-element-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil })],
})
export class BuildingElementOptionsCell {
  public readonly buildingElement = input.required<BuildingElement>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManageBuildingElementContext>(BuildingElementDialog, {
      context: {
        action: 'update',
        buildingElement: this.buildingElement(),
      },
      showCloseButton: false,
    });
  }
}
