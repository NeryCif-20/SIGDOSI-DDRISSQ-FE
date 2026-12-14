import { Component, computed, model } from '@angular/core';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { injectDmsQueries } from '../../queries/inject-dms-queries';
import { Paged } from '../../../../shared/types/pagination-types';
import { Dms } from '../../types/dms-types';

function mapDmsOptions({ content }: Paged<Dms>) {
  return content.map(({ id: value, name: label }) => ({ value, label }));
}

@Component({
  imports: [HlmComboboxImports],
  selector: 'sigdosi-dms-selector',
  styles: ``,
  templateUrl: './dms-selector.html',
})
export class DmsSelector {
  public readonly selectedDms = model.required<string[]>();

  private readonly dmsQueries = injectDmsQueries();

  private readonly dmsQuery = injectQuery(() => ({
    ...this.dmsQueries.lists(),
    select: mapDmsOptions,
  }));

  protected readonly dms = computed(() => this.dmsQuery.data() ?? []);

  private readonly labelById = computed(
    () => new Map(this.dms().map(({ value, label }) => [value, label])),
  );

  protected readonly getLabel = (value: string) => this.labelById().get(value) ?? value;
}
