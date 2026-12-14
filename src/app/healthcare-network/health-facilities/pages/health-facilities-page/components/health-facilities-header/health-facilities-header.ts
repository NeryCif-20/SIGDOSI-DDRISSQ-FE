import { Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { PageHeader } from '../../../../../../shared/components/page-header/page-header';
import { HealthFacilityDialogService } from '../../../../services/health-facility-dialog-service';

@Component({
  imports: [HlmButtonImports, NgIcon, PageHeader],
  selector: 'sigdosi-health-facilities-header',
  styles: ``,
  templateUrl: './health-facilities-header.html',
  providers: [provideIcons({ lucidePlus })],
})
export class HealthFacilitiesHeader {
  private readonly healthFacilityDialog = inject(HealthFacilityDialogService);

  protected openCreateDialog() {
    this.healthFacilityDialog.open({ action: 'create' });
  }
}
