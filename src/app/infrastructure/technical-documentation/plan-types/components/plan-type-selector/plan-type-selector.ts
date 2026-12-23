import { Component, computed, model, input, output } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { Paged } from '../../../../../shared/types/pagination-types';
import { injectPlanTypeQueries } from '../../queries/inject-plan-type-queries';
import { PlanType } from '../../types/plan-type-types';

function mapPlanTypeOptions({ content }: Paged<PlanType>) {
  return content.map(({ id: value, code, name }) => ({ value, label: `${code} - ${name}` }));
}

@Component({
  imports: [HlmComboboxImports],
  selector: 'sigdosi-plan-type-selector',
  styles: ``,
  templateUrl: './plan-type-selector.html',
})
export class PlanTypeSelector implements FormValueControl<string[]> {
  public readonly value = model.required<string[]>();
  public readonly disabled = input(false);

  public readonly touch = output();

  private readonly planTypeQueries = injectPlanTypeQueries();

  private readonly planTypeQuery = injectQuery(() => ({
    ...this.planTypeQueries.lists(),
    select: mapPlanTypeOptions,
  }));

  protected readonly planTypes = computed(() => this.planTypeQuery.data() ?? []);

  private readonly labelById = computed(
    () => new Map(this.planTypes().map(({ value, label }) => [value, label])),
  );

  protected readonly getLabel = (value: string) => this.labelById().get(value) ?? value;
}
