import { Component, computed, model } from '@angular/core';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { injectRoleQueries } from '../../queries/inject-role-queries';

@Component({
  imports: [HlmComboboxImports, HlmSpinnerImports],
  selector: 'sigdosi-role-selector',
  styles: ``,
  templateUrl: './role-selector.html',
})
export class RoleSelector {
  public readonly selectedRoles = model.required<string[]>();

  private readonly roleQueries = injectRoleQueries();

  protected readonly query = injectQuery(() => this.roleQueries.lists());

  protected readonly roles = computed(() =>
    (this.query.data()?.content ?? []).map(({ id: value, name: label }) => ({ value, label })),
  );

  protected readonly getLabel = (value: string) =>
    this.roles().find((role) => role.value === value)?.label ?? value;
}
