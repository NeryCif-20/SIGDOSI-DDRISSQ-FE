import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HealthFacilityTypeDialog } from '../../../../components/health-facility-type-dialog/health-facility-type-dialog';
import {
  HealthFacilityType,
  ManageHealthFacilityTypeContext,
} from '../../../../types/health-facility-type-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-health-facility-type-options-cell',
  styles: ``,
  templateUrl: './health-facility-type-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil })],
})
export class HealthFacilityTypeOptionsCell {
  public readonly healthFacilityType = input.required<HealthFacilityType>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManageHealthFacilityTypeContext>(HealthFacilityTypeDialog, {
      context: {
        action: 'update',
        healthFacilityType: this.healthFacilityType(),
      },
      showCloseButton: false,
    });
  }
}
