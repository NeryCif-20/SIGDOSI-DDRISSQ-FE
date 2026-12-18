import { Component, model, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFilterX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { SearchInput } from '../../../../../../../shared/components/search-input/search-input';

@Component({
  imports: [SearchInput, HlmButtonImports, NgIcon],
  selector: 'sigdosi-plan-types-filters',
  templateUrl: './plan-types-filters.html',
  providers: [provideIcons({ lucideFilterX })],
})
export class PlanTypesFilters {
  public readonly searchTerm = model.required<string>();

  public readonly cleanFilters = output();
}
