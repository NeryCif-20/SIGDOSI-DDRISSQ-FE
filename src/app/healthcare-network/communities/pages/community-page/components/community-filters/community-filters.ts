import { Component, model, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFilterX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { SearchInput } from '../../../../../../shared/components/search-input/search-input';
import { DmsSelector } from '../../../../../dms/components/dms-selector/dms-selector';
import { RissSelector } from '../../../../../riss/components/riss-selector/riss-selector';
import { NumberInput } from '../../../../../../shared/components/number-input/number-input';
import { NgxMaskDirective } from 'ngx-mask';
import { HlmSliderImports } from '@spartan-ng/helm/slider';

@Component({
  imports: [
    SearchInput,
    DmsSelector,
    RissSelector,
    HlmButtonImports,
    HlmInputImports,
    NgIcon,
    NumberInput,
    NgxMaskDirective,
    HlmSliderImports,
  ],
  selector: 'sigdosi-community-filters',
  styles: ``,
  templateUrl: './community-filters.html',
  providers: [provideIcons({ lucideFilterX })],
})
export class CommunityFilters {
  public readonly searchTerm = model.required<string>();
  public readonly selectedDms = model.required<string[]>();
  public readonly selectedRiss = model.required<string[]>();
  public readonly territory = model.required<number | null>();
  public readonly sector = model.required<string>();
  public readonly minPopulation = model.required<number | null>();
  public readonly maxPopulation = model.required<number | null>();

  public readonly cleanFilters = output();
}
