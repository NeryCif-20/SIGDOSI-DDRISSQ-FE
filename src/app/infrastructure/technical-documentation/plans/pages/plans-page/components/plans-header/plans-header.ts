import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideHospital, lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { PageHeader } from '../../../../../../../shared/components/page-header/page-header';
import { PlanDialog } from '../../../../components/plan-dialog/plan-dialog';
import { ManagePlanContext } from '../../../../types/plan-types';

@Component({
  imports: [PageHeader, HlmButtonImports, NgIcon, RouterLink],
  selector: 'sigdosi-plans-header',
  styles: ``,
  templateUrl: './plans-header.html',
  providers: [provideIcons({ lucideHospital, lucidePlus })],
})
export class PlansHeader {
  public readonly healthFacilityId = input.required<string>();

  private readonly dialog = inject(HlmDialogService);

  protected openCreateDialog() {
    this.dialog.open<void, ManagePlanContext>(PlanDialog, {
      context: { action: 'create', healthFacilityId: this.healthFacilityId() },
      showCloseButton: false,
      contentClass: 'sm:max-w-xl',
    });
  }
}
