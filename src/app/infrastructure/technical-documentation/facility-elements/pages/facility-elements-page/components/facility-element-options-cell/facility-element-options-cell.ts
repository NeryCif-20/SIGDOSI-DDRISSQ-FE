import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil, lucideTrash } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { FacilityElementDialog } from '../../../../components/facility-element-dialog/facility-element-dialog';
import {
  FacilityElement,
  ManageFacilityElementContext,
} from '../../../../types/facility-element-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-facility-element-options-cell',
  styles: ``,
  templateUrl: './facility-element-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil, lucideTrash })],
})
export class FacilityElementOptionsCell {
  public readonly healthFacilityId = input.required<string>();
  public readonly facilityElement = input.required<FacilityElement>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManageFacilityElementContext>(FacilityElementDialog, {
      context: {
        action: 'update',
        healthFacilityId: this.healthFacilityId(),
        facilityElement: this.facilityElement(),
      },
      showCloseButton: false,
    });
  }

  protected openDeleteDialog() {
    this.dialog.open<void, ManageFacilityElementContext>(FacilityElementDialog, {
      context: {
        action: 'delete',
        healthFacilityId: this.healthFacilityId(),
        facilityElement: this.facilityElement(),
      },
      showCloseButton: false,
    });
  }
}
