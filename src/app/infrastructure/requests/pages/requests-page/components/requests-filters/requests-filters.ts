import { Component, computed, input, model, output, viewChild } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFilterX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDatePickerImports, HlmDateRangePicker } from '@spartan-ng/helm/date-picker';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { CommunitySelector } from '../../../../../../healthcare-network/communities/components/community-selector/community-selector';
import { DmsSelector } from '../../../../../../healthcare-network/dms/components/dms-selector/dms-selector';
import { HealthFacilitySelector } from '../../../../../../healthcare-network/health-facilities/components/health-facility-selector/health-facility-selector';
import { RissSelector } from '../../../../../../healthcare-network/riss/components/riss-selector/riss-selector';
import { RangeInput } from '../../../../../../shared/components/range-input/range-input';
import { SearchInput } from '../../../../../../shared/components/search-input/search-input';
import { Range } from '../../../../../../shared/types/range-types';
import { CALENDAR_I18N_PROVIDER } from '../../../../../../shared/utils/calendar-util';
import { toDate, toDisplayDate, toIsoDate } from '../../../../../../shared/utils/date-util';

@Component({
  imports: [
    HlmButtonImports,
    HlmFieldImports,
    HlmDatePickerImports,
    RangeInput,
    NgIcon,
    SearchInput,
    DmsSelector,
    RissSelector,
    CommunitySelector,
    HealthFacilitySelector,
  ],
  selector: 'sigdosi-requests-filters',
  styles: ``,
  templateUrl: './requests-filters.html',
  providers: [provideIcons({ lucideFilterX }), CALENDAR_I18N_PROVIDER],
})
export class RequestsFilters {
  public readonly showTerritory = input.required<boolean>();
  public readonly search = model.required<string>();
  public readonly selectedDms = model.required<string[]>();
  public readonly selectedRiss = model.required<string[]>();
  public readonly selectedCommunities = model.required<string[]>();
  public readonly selectedHealthFacilities = model.required<string[]>();
  public readonly aproximateCostBounds = input.required<Range<number>>();
  public readonly aproximateCostRange = model.required<Range<number | null>>();
  public readonly roomsToExpandBounds = input.required<Range<number>>();
  public readonly roomsToExpandRange = model.required<Range<number | null>>();
  public readonly requestedDateRange = model.required<Range<string>>();

  public readonly cleanFilters = output();

  private readonly datePicker = viewChild.required<HlmDateRangePicker<Date>>('datePicker');

  protected readonly today = new Date();

  protected readonly selectedDates = computed<[Date, Date] | undefined>(() => {
    const { min, max } = this.requestedDateRange();
    return min && max ? [toDate(min), toDate(max)] : undefined;
  });

  protected readonly datePlaceholder = computed(() => {
    const { min, max } = this.requestedDateRange();
    if (min) {
      return `Desde ${toDisplayDate(toDate(min))}`;
    }
    return max ? `Hasta ${toDisplayDate(toDate(max))}` : 'Fecha de solicitud';
  });

  protected readonly formatDates = (dates: [Date | null, Date | null]) =>
    dates.map((date) => (date ? toDisplayDate(date) : '…')).join(' - ');

  protected onDatesChange(dates: [Date, Date] | null) {
    const { min, max } = this.requestedDateRange();
    if (!dates && !min && !max) {
      return;
    }
    const [from, to] = dates ? dates.map(toIsoDate) : ['', ''];
    this.requestedDateRange.set({ min: from, max: to });
  }

  protected onClean() {
    const { min, max } = this.requestedDateRange();
    if (!min && !max) {
      this.datePicker().reset();
    }
    this.cleanFilters.emit();
  }
}
