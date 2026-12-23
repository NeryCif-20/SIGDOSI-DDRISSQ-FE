import { Component, computed, model, input, output } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { injectRoleQueries } from '../../queries/inject-role-queries';
import { Paged } from '../../../../shared/types/pagination-types';
import { Role } from '../../types/role-types';

function mapRoleOptions({ content }: Paged<Role>) {
  return content.map(({ id: value, name: label }) => ({ value, label }));
}

@Component({
  imports: [HlmComboboxImports, HlmSpinnerImports],
  selector: 'sigdosi-role-selector',
  styles: ``,
  templateUrl: './role-selector.html',
})
export class RoleSelector implements FormValueControl<string[]> {
  public readonly value = model.required<string[]>();
  public readonly disabled = input(false);

  public readonly touch = output();

  private readonly roleQueries = injectRoleQueries();

  private readonly rolesQuery = injectQuery(() => ({
    ...this.roleQueries.lists(),
    select: mapRoleOptions,
  }));

  protected readonly roles = computed(() => this.rolesQuery.data() ?? []);

  private readonly labelById = computed(
    () => new Map(this.roles().map(({ value, label }) => [value, label])),
  );

  protected readonly getLabel = (value: string) => this.labelById().get(value) ?? value;
}
