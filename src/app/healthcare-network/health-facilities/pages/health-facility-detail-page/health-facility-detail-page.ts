import { Component, computed, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePencil } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { injectQuery } from '@tanstack/angular-query';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { injectQueryParams } from '../../../../shared/query-params/inject-query-params';
import { arrayParam } from '../../../../shared/query-params/query-param-codecs';
import { injectHealthFacilityQueries } from '../../queries/inject-health-facility-queries';
import { HealthFacilityDialogService } from '../../services/health-facility-dialog-service';
import {
  DEFAULT_HEALTH_FACILITY_TAB,
  HEALTH_FACILITY_TABS,
} from '../../types/health-facility-types';
import { HealthFacilityGeneralTab } from './components/health-facility-general-tab/health-facility-general-tab';

@Component({
  imports: [PageHeader, HlmButtonImports, HlmTabsImports, NgIcon, HealthFacilityGeneralTab],
  selector: 'sigdosi-health-facility-detail-page',
  styles: ``,
  templateUrl: './health-facility-detail-page.html',
  providers: [provideIcons({ lucidePencil })],
})
export default class HealthFacilityDetailPage {
  public readonly id = input.required<string>();

  protected readonly tabs = HEALTH_FACILITY_TABS;

  private readonly healthFacilityQueries = injectHealthFacilityQueries();
  private readonly healthFacilityDialog = inject(HealthFacilityDialogService);

  private readonly queryParams = injectQueryParams({
    tab: arrayParam({
      defaultValue: [DEFAULT_HEALTH_FACILITY_TAB],
      allowedValues: HEALTH_FACILITY_TABS,
    }),
  });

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
}
