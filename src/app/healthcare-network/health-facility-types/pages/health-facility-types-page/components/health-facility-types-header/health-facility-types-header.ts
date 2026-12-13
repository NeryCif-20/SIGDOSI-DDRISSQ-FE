import { Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { PageHeader } from '../../../../../../shared/components/page-header/page-header';
import { HealthFacilityTypeDialog } from '../../../../components/health-facility-type-dialog/health-facility-type-dialog';
import { ManageHealthFacilityTypeContext } from '../../../../types/health-facility-type-types';

@Component({
  imports: [HlmButtonImports, NgIcon, PageHeader],
  selector: 'sigdosi-health-facility-types-header',
  styles: ``,
  templateUrl: './health-facility-types-header.html',
  providers: [provideIcons({ lucidePlus })],
})
export class HealthFacilityTypesHeader {
  private readonly dialog = inject(HlmDialogService);

  protected openCreateDialog() {
    this.dialog.open<void, ManageHealthFacilityTypeContext>(HealthFacilityTypeDialog, {
      context: {
        action: 'create',
      },
      showCloseButton: false,
    });
  }
}
