import { Component, model, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFilterX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { SearchInput } from '../../../../../../shared/components/search-input/search-input';
import {
  HAS_BUILDING_MATERIAL_LABELS,
  HAS_BUILDING_MATERIAL_VALUES,
  HasBuildingMaterialValue,
} from '../../../../types/building-element-types';

@Component({
  imports: [SearchInput, HlmComboboxImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-building-elements-filters',
  styles: ``,
  templateUrl: './building-elements-filters.html',
  providers: [provideIcons({ lucideFilterX })],
})
export class BuildingElementsFilters {
  public readonly searchTerm = model.required<string>();
  public readonly selectedHasBuildingMaterial = model.required<HasBuildingMaterialValue[]>();

  public readonly cleanFilters = output();

  protected readonly hasBuildingMaterialOptions = HAS_BUILDING_MATERIAL_VALUES;

  protected readonly getHasBuildingMaterialLabel = (value: HasBuildingMaterialValue) =>
    HAS_BUILDING_MATERIAL_LABELS[value];
}
