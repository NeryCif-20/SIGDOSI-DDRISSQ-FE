import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { BuildingMaterialDialog } from '../../../../components/building-material-dialog/building-material-dialog';
import {
  BuildingMaterial,
  ManageBuildingMaterialContext,
} from '../../../../types/building-material-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-building-material-options-cell',
  styles: ``,
  templateUrl: './building-material-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil })],
})
export class BuildingMaterialOptionsCell {
  public readonly buildingMaterial = input.required<BuildingMaterial>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManageBuildingMaterialContext>(BuildingMaterialDialog, {
      context: {
        action: 'update',
        buildingMaterial: this.buildingMaterial(),
      },
      showCloseButton: false,
    });
  }
}
