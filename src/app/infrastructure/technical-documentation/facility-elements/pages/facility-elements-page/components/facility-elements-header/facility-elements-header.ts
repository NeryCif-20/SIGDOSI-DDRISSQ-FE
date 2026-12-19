import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideHospital, lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { PageHeader } from '../../../../../../../shared/components/page-header/page-header';
import { FacilityElementDialog } from '../../../../components/facility-element-dialog/facility-element-dialog';
import { ManageFacilityElementContext } from '../../../../types/facility-element-types';

@Component({
  imports: [PageHeader, HlmButtonImports, NgIcon, RouterLink],
  selector: 'sigdosi-facility-elements-header',
  styles: ``,
  templateUrl: './facility-elements-header.html',
  providers: [provideIcons({ lucideHospital, lucidePlus })],
})
export class FacilityElementsHeader {
  public readonly healthFacilityId = input.required<string>();

  private readonly dialog = inject(HlmDialogService);

  protected openCreateDialog() {
    this.dialog.open<void, ManageFacilityElementContext>(FacilityElementDialog, {
      context: { action: 'create', healthFacilityId: this.healthFacilityId() },
      showCloseButton: false,
    });
  }
}
