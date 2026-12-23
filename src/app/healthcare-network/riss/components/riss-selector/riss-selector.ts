import { Component, computed, input, model, output } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { injectRissQueries } from '../../queries/inject-riss-queries';

@Component({
  imports: [HlmComboboxImports],
  selector: 'sigdosi-riss-selector',
  styles: ``,
  templateUrl: './riss-selector.html',
})
export class RissSelector implements FormValueControl<string[]> {
  public readonly value = model.required<string[]>();
  public readonly disabled = input(false);
  public readonly selectedDms = input<string[]>([]);

  public readonly touch = output();

  private readonly rissQueries = injectRissQueries();

  private readonly rissQuery = injectQuery(() => ({
    ...this.rissQueries.lists(),
    select: (data) => data.content,
  }));

  protected readonly riss = computed(() => {
    const selectedDms = this.selectedDms();
    return (this.rissQuery.data() ?? [])
      .filter(({ dms }) => !selectedDms.length || selectedDms.includes(dms.id))
      .map(({ id: value, name: label }) => ({ value, label }));
  });

  private readonly labelById = computed(
    () => new Map(this.riss().map(({ value, label }) => [value, label])),
  );

  protected readonly getLabel = (value: string) => this.labelById().get(value) ?? value;
}
