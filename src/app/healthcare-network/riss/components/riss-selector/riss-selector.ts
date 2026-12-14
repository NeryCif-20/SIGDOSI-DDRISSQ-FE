import { Component, computed, input, model } from '@angular/core';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { injectRissQueries } from '../../queries/inject-riss-queries';

@Component({
  imports: [HlmComboboxImports],
  selector: 'sigdosi-riss-selector',
  styles: ``,
  templateUrl: './riss-selector.html',
})
export class RissSelector {
  public readonly selectedRiss = model.required<string[]>();
  public readonly selectedDms = input<string[]>([]);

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
