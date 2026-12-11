import { Component, model, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFilterX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { SearchInput } from '../../../../../../shared/components/search-input/search-input';

import { DmsSelector } from '../../../../../dms/components/dms-selector/dms-selector';

@Component({
  imports: [SearchInput, DmsSelector, HlmButtonImports, NgIcon],
  selector: 'sigdosi-riss-filters',
  styles: ``,
  templateUrl: './riss-filters.html',
  providers: [provideIcons({ lucideFilterX })],
})
export class RissFilters {
  public readonly searchTerm = model.required<string>();
  public readonly selectedDms = model.required<string[]>();

  public readonly cleanFilters = output();
}
