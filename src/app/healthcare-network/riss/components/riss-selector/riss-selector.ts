import { Component, computed, model } from '@angular/core';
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

  private readonly rissQueries = injectRissQueries();

  protected readonly query = injectQuery(() => this.rissQueries.lists());

  protected readonly riss = computed(() =>
    (this.query.data()?.content ?? []).map(({ id: value, name: label }) => ({ value, label })),
  );

  protected readonly getLabel = (value: string) =>
    this.riss().find((item) => item.value === value)?.label ?? value;
}
