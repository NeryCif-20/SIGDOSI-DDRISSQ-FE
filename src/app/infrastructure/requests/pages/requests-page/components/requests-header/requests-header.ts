import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideHospital, lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HealthFacility } from '../../../../../../healthcare-network/health-facilities/types/health-facility-types';
import { toHealthFacilityLabel } from '../../../../../../healthcare-network/health-facilities/utils/health-facility-util';
import { PageHeader } from '../../../../../../shared/components/page-header/page-header';
import { RequestDialog } from '../../../../components/request-dialog/request-dialog';
import { ManageRequestContext } from '../../../../types/request-types';

@Component({
  imports: [PageHeader, HlmButtonImports, NgIcon, RouterLink],
  selector: 'sigdosi-requests-header',
  styles: ``,
  templateUrl: './requests-header.html',
  providers: [provideIcons({ lucideHospital, lucidePlus })],
})
export class RequestsHeader {
  public readonly healthFacility = input<HealthFacility>();

  private readonly dialog = inject(HlmDialogService);

  protected readonly description = computed(() => {
    const healthFacility = this.healthFacility();
    return healthFacility
      ? toHealthFacilityLabel(healthFacility)
      : 'Gestiona las solicitudes y su avance.';
  });

  protected openCreateDialog() {
    this.dialog.open<void, ManageRequestContext>(RequestDialog, {
      context: { action: 'create', healthFacility: this.healthFacility() },
      showCloseButton: false,
      contentClass: 'sm:max-w-2xl',
    });
  }
}
