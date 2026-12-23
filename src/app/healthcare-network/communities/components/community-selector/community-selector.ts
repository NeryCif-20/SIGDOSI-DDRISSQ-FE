import { Component, computed, input, model, output } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { injectCommunityQueries } from '../../queries/inject-community-queries';

@Component({
  imports: [HlmComboboxImports],
  selector: 'sigdosi-community-selector',
  styles: ``,
  templateUrl: './community-selector.html',
})
export class CommunitySelector implements FormValueControl<string[]> {
  public readonly value = model.required<string[]>();
  public readonly disabled = input(false);
  public readonly selectedDms = input<string[]>([]);
  public readonly selectedRiss = input<string[]>([]);

  public readonly touch = output();

  private readonly communityQueries = injectCommunityQueries();

  private readonly communitiesQuery = injectQuery(() => ({
    ...this.communityQueries.lists(),
    select: (data) => data.content,
  }));

  protected readonly communities = computed(() => {
    const selectedDms = this.selectedDms();
    const selectedRiss = this.selectedRiss();
    return (this.communitiesQuery.data() ?? [])
      .filter(
        ({ riss }) =>
          (!selectedDms.length || selectedDms.includes(riss.dms.id)) &&
          (!selectedRiss.length || selectedRiss.includes(riss.id)),
      )
      .map(({ id: value, name: label }) => ({ value, label }));
  });

  private readonly labelById = computed(
    () => new Map(this.communities().map(({ value, label }) => [value, label])),
  );

  protected readonly getLabel = (value: string) => this.labelById().get(value) ?? value;
}
