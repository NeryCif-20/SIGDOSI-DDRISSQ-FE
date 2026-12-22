import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil, lucideTrash } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { PlanDialog } from '../../../../components/plan-dialog/plan-dialog';
import { ManagePlanContext, Plan } from '../../../../types/plan-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-plan-options-cell',
  styles: ``,
  templateUrl: './plan-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil, lucideTrash })],
})
export class PlanOptionsCell {
  public readonly healthFacilityId = input.required<string>();
  public readonly plan = input.required<Plan>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManagePlanContext>(PlanDialog, {
      context: {
        action: 'update',
        healthFacilityId: this.healthFacilityId(),
        plan: this.plan(),
      },
      showCloseButton: false,
      contentClass: 'sm:max-w-xl',
    });
  }

  protected openDeleteDialog() {
    this.dialog.open<void, ManagePlanContext>(PlanDialog, {
      context: {
        action: 'delete',
        healthFacilityId: this.healthFacilityId(),
        plan: this.plan(),
      },
      showCloseButton: false,
    });
  }
}
