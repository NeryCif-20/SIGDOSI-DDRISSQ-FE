import { Component, model, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFilterX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NumberInput } from '../../../../../../../shared/components/number-input/number-input';
import { PlanTypeSelector } from '../../../../../plan-types/components/plan-type-selector/plan-type-selector';
import { PLAN_MAX_VERSION } from '../../../../types/plan-types';

@Component({
  imports: [PlanTypeSelector, NumberInput, HlmButtonImports, NgIcon],
  selector: 'sigdosi-plans-filters',
  styles: ``,
  templateUrl: './plans-filters.html',
  providers: [provideIcons({ lucideFilterX })],
})
export class PlansFilters {
  public readonly selectedPlanTypes = model.required<string[]>();
  public readonly version = model.required<number | null>();

  public readonly cleanFilters = output();

  protected readonly maxVersion = PLAN_MAX_VERSION;
}
