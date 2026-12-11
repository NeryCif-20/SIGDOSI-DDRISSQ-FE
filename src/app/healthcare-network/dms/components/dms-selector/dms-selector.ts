import { Component, computed, model } from '@angular/core';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { injectDmsQueries } from '../../queries/inject-dms-queries';

@Component({
  imports: [HlmComboboxImports],
  selector: 'sigdosi-dms-selector',
  styles: ``,
  templateUrl: './dms-selector.html',
})
export class DmsSelector {
  public readonly selectedDms = model.required<string[]>();

  private readonly dmsQueries = injectDmsQueries();

  protected readonly query = injectQuery(() => this.dmsQueries.lists());

  protected readonly dms = computed(() =>
    (this.query.data()?.content ?? []).map(({ id: value, name: label }) => ({ value, label })),
  );

  protected readonly getLabel = (value: string) =>
    this.dms().find((item) => item.value === value)?.label ?? value;
}
