import { Component, computed, input, model, output } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { injectHealthFacilityQueries } from '../../queries/inject-health-facility-queries';
import { filterHealthFacilities, toHealthFacilityLabel } from '../../utils/health-facility-util';

@Component({
  imports: [HlmComboboxImports],
  selector: 'sigdosi-health-facility-selector',
  styles: ``,
  templateUrl: './health-facility-selector.html',
  host: { class: 'block' },
})
export class HealthFacilitySelector implements FormValueControl<string> {
  public readonly multiple = input(false);
  public readonly value = model('');
  public readonly disabled = input(false);
  public readonly selectedHealthFacilities = model<string[]>([]);
  public readonly selectedDms = input<string[]>([]);
  public readonly selectedRiss = input<string[]>([]);
  public readonly selectedCommunities = input<string[]>([]);
  public readonly inputId = input('health-facility');

  public readonly touch = output();

  private readonly healthFacilityQueries = injectHealthFacilityQueries();

  private readonly healthFacilitiesQuery = injectQuery(() => ({
    ...this.healthFacilityQueries.lists(),
    select: (data) => data.content,
  }));

  protected readonly healthFacilities = computed(() =>
    filterHealthFacilities(
      this.healthFacilitiesQuery.data() ?? [],
      this.selectedDms(),
      this.selectedRiss(),
      this.selectedCommunities(),
    ).map((healthFacility) => ({
      value: healthFacility.id,
      label: toHealthFacilityLabel(healthFacility),
    })),
  );

  private readonly labelById = computed(
    () =>
      new Map(
        (this.healthFacilitiesQuery.data() ?? []).map((healthFacility) => [
          healthFacility.id,
          toHealthFacilityLabel(healthFacility),
        ]),
      ),
  );

  protected readonly getLabel = (value: string) => this.labelById().get(value) ?? value;
}
