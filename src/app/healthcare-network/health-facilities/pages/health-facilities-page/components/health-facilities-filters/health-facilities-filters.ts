import { Component, computed, input, model, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFilterX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { RangeInput } from '../../../../../../shared/components/range-input/range-input';
import { Range } from '../../../../../../shared/types/range-types';
import { CommunitySelector } from '../../../../../communities/components/community-selector/community-selector';
import { DmsSelector } from '../../../../../dms/components/dms-selector/dms-selector';
import { injectHealthFacilityTypeQueries } from '../../../../../health-facility-types/queries/inject-health-facility-type-queries';
import {
  HEADQUARTERS_LABELS,
  HEADQUARTERS_VALUES,
  HEALTH_FACILITY_STATUS_LABELS,
  HEALTH_FACILITY_STATUSES,
  HealthFacilityStatus,
  HeadquartersValue,
  PROPERTY_STATUS_LABELS,
  PROPERTY_STATUSES,
  PROPERTY_TENURE_LABELS,
  PROPERTY_TENURES,
  PropertyStatus,
  PropertyTenure,
} from '../../../../types/health-facility-types';
import { RissSelector } from '../../../../../riss/components/riss-selector/riss-selector';

@Component({
  imports: [
    HlmComboboxImports,
    HlmButtonImports,
    NgIcon,
    RangeInput,
    DmsSelector,
    RissSelector,
    CommunitySelector,
  ],
  selector: 'sigdosi-health-facilities-filters',
  styles: ``,
  templateUrl: './health-facilities-filters.html',
  providers: [provideIcons({ lucideFilterX })],
})
export class HealthFacilitiesFilters {
  public readonly selectedDms = model.required<string[]>();
  public readonly selectedRiss = model.required<string[]>();
  public readonly selectedCommunities = model.required<string[]>();
  public readonly selectedType = model.required<string[]>();
  public readonly selectedHeadquarters = model.required<HeadquartersValue[]>();
  public readonly selectedStatus = model.required<HealthFacilityStatus[]>();
  public readonly selectedPropertyTenure = model.required<PropertyTenure[]>();
  public readonly selectedPropertyStatus = model.required<PropertyStatus[]>();
  public readonly totalLandAreaRange = model.required<Range<number | null>>();
  public readonly buildingFootprintRange = model.required<Range<number | null>>();
  public readonly availableExpansionAreaRange = model.required<Range<number | null>>();
  public readonly totalLandAreaBounds = input.required<Range<number>>();
  public readonly buildingFootprintBounds = input.required<Range<number>>();
  public readonly availableExpansionAreaBounds = input.required<Range<number>>();

  public readonly cleanFilters = output();

  private readonly healthFacilityTypeQueries = injectHealthFacilityTypeQueries();

  protected readonly typesQuery = injectQuery(() => this.healthFacilityTypeQueries.lists());

  protected readonly typeOptions = computed(() =>
    (this.typesQuery.data()?.content ?? []).map(({ id: value, name: label }) => ({
      value,
      label,
    })),
  );

  protected readonly headquartersOptions = HEADQUARTERS_VALUES;
  protected readonly statusOptions = HEALTH_FACILITY_STATUSES;
  protected readonly propertyTenureOptions = PROPERTY_TENURES;
  protected readonly propertyStatusOptions = PROPERTY_STATUSES;

  protected readonly getTypeLabel = (value: string) =>
    this.typeOptions().find((type) => type.value === value)?.label ?? value;
  protected readonly getHeadquartersLabel = (value: HeadquartersValue) =>
    HEADQUARTERS_LABELS[value];
  protected readonly getStatusLabel = (value: HealthFacilityStatus) =>
    HEALTH_FACILITY_STATUS_LABELS[value];
  protected readonly getPropertyTenureLabel = (value: PropertyTenure) =>
    PROPERTY_TENURE_LABELS[value];
  protected readonly getPropertyStatusLabel = (value: PropertyStatus) =>
    PROPERTY_STATUS_LABELS[value];
}
