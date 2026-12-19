import { Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBlocks } from '@ng-icons/lucide';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { FacilityElement } from '../../../../types/facility-element-types';
import { FacilityElementOptionsCell } from '../facility-element-options-cell/facility-element-options-cell';

@Component({
  imports: [HlmItemImports, HlmEmptyImports, NgIcon, FacilityElementOptionsCell],
  selector: 'sigdosi-facility-elements-list',
  styles: ``,
  templateUrl: './facility-elements-list.html',
  providers: [provideIcons({ lucideBlocks })],
})
export class FacilityElementsList {
  public readonly healthFacilityId = input.required<string>();
  public readonly facilityElements = input.required<FacilityElement[]>();
}
