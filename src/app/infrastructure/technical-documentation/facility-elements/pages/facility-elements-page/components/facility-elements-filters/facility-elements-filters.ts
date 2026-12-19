import { Component, model, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFilterX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { SearchInput } from '../../../../../../../shared/components/search-input/search-input';
import { BuildingMaterialSelector } from '../../../../../../catalogs/building-materials/components/building-material-selector/building-material-selector';

@Component({
  imports: [SearchInput, BuildingMaterialSelector, HlmButtonImports, NgIcon],
  selector: 'sigdosi-facility-elements-filters',
  styles: ``,
  templateUrl: './facility-elements-filters.html',
  providers: [provideIcons({ lucideFilterX })],
})
export class FacilityElementsFilters {
  public readonly searchTerm = model.required<string>();
  public readonly selectedBuildingMaterials = model.required<string[]>();

  public readonly cleanFilters = output();
}
