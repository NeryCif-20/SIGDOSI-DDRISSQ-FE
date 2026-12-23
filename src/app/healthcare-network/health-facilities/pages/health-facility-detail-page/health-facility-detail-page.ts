import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowLeft,
  lucideBrickWall,
  lucideClipboardList,
  lucideImagePlus,
  lucidePencil,
  lucidePencilRuler,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { injectQuery } from '@tanstack/angular-query';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { injectHealthFacilityQueries } from '../../queries/inject-health-facility-queries';
import { injectHealthFacilityDetailQueryParams } from '../../query-params/inject-health-facility-detail-query-params';
import { HealthFacilityDialogService } from '../../services/health-facility-dialog-service';
import { HEALTH_FACILITY_TABS } from '../../types/health-facility-types';
import { HealthFacilityGeneralTab } from './components/health-facility-general-tab/health-facility-general-tab';
import { HealthFacilityLocationTab } from './components/health-facility-location-tab/health-facility-location-tab';
import { HealthFacilityImagesTab } from './components/health-facility-images-tab/health-facility-images-tab';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { ManageHealthFacilityImagesContext } from '../../types/health-facility-image-types';
import { HealthFacilityImageDialog } from '../../components/health-facility-image-dialog/health-facility-image-dialog';

@Component({
  imports: [
    PageHeader,
    HlmButtonImports,
    HlmTabsImports,
    NgIcon,
    RouterLink,
    HealthFacilityGeneralTab,
    HealthFacilityLocationTab,
    HealthFacilityImagesTab,
  ],
  selector: 'sigdosi-health-facility-detail-page',
  styles: ``,
  templateUrl: './health-facility-detail-page.html',
  providers: [
    provideIcons({
      lucideArrowLeft,
      lucidePencil,
      lucideImagePlus,
      lucidePencilRuler,
      lucideBrickWall,
      lucideClipboardList,
    }),
  ],
  host: {
    class: 'flex min-h-0 flex-1 flex-col',
  },
})
export default class HealthFacilityDetailPage {
  public readonly id = input.required<string>();

  protected readonly tabs = HEALTH_FACILITY_TABS;

  private readonly dialog = inject(HlmDialogService);
  private readonly healthFacilityQueries = injectHealthFacilityQueries();
  private readonly healthFacilityDialog = inject(HealthFacilityDialogService);

  private readonly queryParams = injectHealthFacilityDetailQueryParams();

  private readonly query = injectQuery(() => this.healthFacilityQueries.detail(this.id()));

  protected readonly healthFacility = computed(() => this.query.data()!);

  protected readonly activeTab = computed(() => this.queryParams.state().tab[0]);

  protected onTabChange(tab: string) {
    const next = HEALTH_FACILITY_TABS.find((value) => value === tab);
    if (next) {
      this.queryParams.patch({ tab: [next] }, { replaceUrl: false });
    }
  }

  protected openUpdateDialog() {
    this.healthFacilityDialog.open({
      action: 'update',
      healthFacility: this.healthFacility(),
    });
  }

  protected openUploadDialog() {
    this.dialog.open<void, ManageHealthFacilityImagesContext>(HealthFacilityImageDialog, {
      context: { healthFacilityId: this.healthFacility().id },
      contentClass: 'sm:max-w-xl',
    });
  }
}
