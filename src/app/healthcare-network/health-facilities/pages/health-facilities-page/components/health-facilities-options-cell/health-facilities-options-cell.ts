import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideBrickWall,
  lucideClipboardList,
  lucideEllipsis,
  lucideEye,
  lucidePencil,
  lucidePencilRuler,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HealthFacilityDialogService } from '../../../../services/health-facility-dialog-service';
import { HealthFacility } from '../../../../types/health-facility-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon, RouterLink],
  selector: 'sigdosi-health-facilities-options-cell',
  styles: ``,
  templateUrl: './health-facilities-options-cell.html',
  providers: [
    provideIcons({
      lucideEllipsis,
      lucideEye,
      lucidePencil,
      lucidePencilRuler,
      lucideBrickWall,
      lucideClipboardList,
    }),
  ],
})
export class HealthFacilitiesOptionsCell {
  public readonly healthFacility = input.required<HealthFacility>();

  private readonly healthFacilityDialog = inject(HealthFacilityDialogService);

  protected openUpdateDialog() {
    this.healthFacilityDialog.open({
      action: 'update',
      healthFacility: this.healthFacility(),
    });
  }
}
