import { inject, Service } from '@angular/core';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HealthFacilityDialog } from '../components/health-facility-dialog/health-facility-dialog';
import { ManageHealthFacilityContext } from '../types/health-facility-types';

@Service()
export class HealthFacilityDialogService {
  private readonly dialog = inject(HlmDialogService);

  public open(context: ManageHealthFacilityContext) {
    this.dialog.open<void, ManageHealthFacilityContext>(HealthFacilityDialog, {
      context,
      contentClass: 'sm:max-w-2xl',
    });
  }
}
