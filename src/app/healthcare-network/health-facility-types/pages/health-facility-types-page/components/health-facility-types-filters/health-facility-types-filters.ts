import { Component, model, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFilterX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { SearchInput } from '../../../../../../shared/components/search-input/search-input';

@Component({
  imports: [SearchInput, HlmButtonImports, NgIcon],
  selector: 'sigdosi-health-facility-types-filters',
  styles: ``,
  templateUrl: './health-facility-types-filters.html',
  providers: [provideIcons({ lucideFilterX })],
})
export class HealthFacilityTypesFilters {
  public readonly searchTerm = model.required<string>();

  public readonly cleanFilters = output();
}
