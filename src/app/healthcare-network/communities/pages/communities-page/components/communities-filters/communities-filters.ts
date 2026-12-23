import { Component, input, model, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFilterX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { NumberInput } from '../../../../../../shared/components/number-input/number-input';
import { RangeInput } from '../../../../../../shared/components/range-input/range-input';
import { SearchInput } from '../../../../../../shared/components/search-input/search-input';
import { Range } from '../../../../../../shared/types/range-types';
import { DmsSelector } from '../../../../../dms/components/dms-selector/dms-selector';
import { RissSelector } from '../../../../../riss/components/riss-selector/riss-selector';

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
    RangeInput,
  ],
  selector: 'sigdosi-communities-filters',
  styles: ``,
  templateUrl: './communities-filters.html',
  providers: [provideNgxMask(), provideIcons({ lucideFilterX })],
})
export class CommunitiesFilters {
  public readonly searchTerm = model.required<string>();
  public readonly selectedDms = model.required<string[]>();
  public readonly selectedRiss = model.required<string[]>();
  public readonly territory = model.required<number | null>();
  public readonly sector = model.required<string>();
  public readonly populationRange = model.required<Range<number | null>>();
  public readonly populationBounds = input.required<Range<number>>();

  public readonly cleanFilters = output();
}
