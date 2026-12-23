import { Component, computed, input, model, output, signal } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEye, lucideSearchX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { SearchInput } from '../../../../shared/components/search-input/search-input';
import { injectQuery } from '@tanstack/angular-query';
import {
  Permission,
  PERMISSION_ACTION_LABELS,
  PermissionGroup,
} from '../../types/permission-types';
import { normalize } from '../../../../shared/utils/strings-util';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { TitleCasePipe } from '@angular/common';
import { HlmTooltipImports } from '@spartan-ng/helm/tooltip';
import { injectPermissionQueries } from '../../queries/inject-permission-queries';
import { Paged } from '../../../../shared/types/pagination-types';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';

type CheckState = 'none' | 'all' | 'some';

function mapPermissionGroups({ content }: Paged<Permission>) {
  const groups = new Map<string, Permission[]>();
  for (const permission of content) {
    const group = groups.get(permission.module) ?? [];
    group.push(permission);
    groups.set(permission.module, group);
  }
  return Array.from(groups, ([key, permissions]) => ({
    module: normalize(key),
    permissions,
  }));
}

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmCheckboxImports,
    HlmLabelImports,
    HlmTooltipImports,
    TitleCasePipe,
    SearchInput,
    NgIcon,
    NgScrollbarModule,
    HlmScrollAreaImports,
  ],
  selector: 'sigdosi-permission-selector',
  styles: ``,
  templateUrl: './permission-selector.html',
  providers: [provideIcons({ lucideEye, lucideSearchX })],
})
export class PermissionSelector implements FormValueControl<string[]> {
  public readonly readonly = input<boolean>(false);
  public readonly tooltip = input<boolean>(false);
  public readonly openButtonText = input('Seleccionar...');
  public readonly closeButtonText = input('Cerrar');
  public readonly value = model<string[]>([]);
  public readonly disabled = input(false);

  public readonly touch = output();

  private readonly permissionQueries = injectPermissionQueries();
  private readonly permissionsQuery = injectQuery(() => ({
    ...this.permissionQueries.lists(),
    select: mapPermissionGroups,
  }));

  protected readonly actionLabels = PERMISSION_ACTION_LABELS;
  protected readonly searchTerm = signal('');

  private readonly groups = computed<PermissionGroup[]>(() => this.permissionsQuery.data() ?? []);

  protected readonly description = computed(() =>
    this.readonly() ? 'Visualiza los seleccionados' : 'Selecciona los que necesites...',
  );

  protected readonly selectedSet = computed(() => new Set(this.value()));
  protected readonly filteredGroups = computed(() => {
    const term = normalize(this.searchTerm());
    return term ? this.groups().filter((group) => group.module.includes(term)) : this.groups();
  });
  protected readonly tooltipDisabled = computed(() => !(this.tooltip() && this.readonly()));

  protected readonly groupStates = computed(() => {
    const selected = this.selectedSet();
    const states = new Map<string, CheckState>();
    for (const group of this.filteredGroups()) {
      let count = 0;
      for (const permission of group.permissions) {
        if (selected.has(permission.id)) count++;
      }
      states.set(
        group.module,
        count === 0 ? 'none' : count === group.permissions.length ? 'all' : 'some',
      );
    }
    return states;
  });

  protected toggle(id: string) {
    const exists = this.selectedSet().has(id);
    this.value.update((values) =>
      exists ? values.filter((value) => value !== id) : [...values, id],
    );
  }

  protected toggleGroup(group: PermissionGroup) {
    if (this.readonly()) return;
    const isAllSelected = this.groupStates().get(group.module) === 'all';
    const nextSelected = new Set(this.selectedSet());
    for (const { id } of group.permissions) {
      if (isAllSelected) {
        nextSelected.delete(id);
      } else {
        nextSelected.add(id);
      }
    }
    this.value.set([...nextSelected]);
  }
}
