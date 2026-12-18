import { Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { PageHeader } from '../../../../../../../shared/components/page-header/page-header';
import { PlanTypeDialog } from '../../../../components/plan-type-dialog/plan-type-dialog';
import { ManagePlanTypeContext } from '../../../../types/plan-type-types';

@Component({
  imports: [HlmButtonImports, NgIcon, PageHeader],
  selector: 'sigdosi-plan-types-header',
  templateUrl: './plan-types-header.html',
  providers: [provideIcons({ lucidePlus })],
})
export class PlanTypesHeader {
  private readonly dialog = inject(HlmDialogService);

  protected openCreateDialog() {
    this.dialog.open<void, ManagePlanTypeContext>(PlanTypeDialog, {
      context: {
        action: 'create',
      },
      showCloseButton: false,
    });
  }
}
