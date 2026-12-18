import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucidePencil } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { PlanTypeDialog } from '../../../../components/plan-type-dialog/plan-type-dialog';
import { ManagePlanTypeContext, PlanType } from '../../../../types/plan-type-types';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-plan-type-options-cell',
  templateUrl: './plan-type-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucidePencil })],
})
export class PlanTypeOptionsCell {
  public readonly planType = input.required<PlanType>();

  private readonly dialog = inject(HlmDialogService);

  protected openUpdateDialog() {
    this.dialog.open<void, ManagePlanTypeContext>(PlanTypeDialog, {
      context: {
        action: 'update',
        planType: this.planType(),
      },
      showCloseButton: false,
    });
  }
}
