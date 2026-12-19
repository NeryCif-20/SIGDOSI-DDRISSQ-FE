import { Component, computed, model } from '@angular/core';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { injectQuery } from '@tanstack/angular-query';
import { Paged } from '../../../../../shared/types/pagination-types';
import { injectBuildingMaterialQueries } from '../../queries/inject-building-material-queries';
import { BuildingMaterial } from '../../types/building-material-types';

function mapBuildingMaterialOptions({ content }: Paged<BuildingMaterial>) {
  return content.map(({ id: value, name: label }) => ({ value, label }));
}

@Component({
  imports: [HlmComboboxImports],
  selector: 'sigdosi-building-material-selector',
  styles: ``,
  templateUrl: './building-material-selector.html',
})
export class BuildingMaterialSelector {
  public readonly selectedBuildingMaterials = model.required<string[]>();

  private readonly buildingMaterialQueries = injectBuildingMaterialQueries();

  private readonly buildingMaterialQuery = injectQuery(() => ({
    ...this.buildingMaterialQueries.lists(),
    select: mapBuildingMaterialOptions,
  }));

  protected readonly buildingMaterials = computed(() => this.buildingMaterialQuery.data() ?? []);

  private readonly labelById = computed(
    () => new Map(this.buildingMaterials().map(({ value, label }) => [value, label])),
  );

  protected readonly getLabel = (value: string) => this.labelById().get(value) ?? value;
}
