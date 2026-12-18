import { Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMapPinOff } from '@ng-icons/lucide';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { Map } from '../../../../../../shared/components/map/map';
import { HealthFacility } from '../../../../types/health-facility-types';

@Component({
  imports: [HlmEmptyImports, NgIcon, Map],
  selector: 'sigdosi-health-facility-location-tab',
  styles: ``,
  templateUrl: './health-facility-location-tab.html',
  providers: [provideIcons({ lucideMapPinOff })],
  host: {
    class: 'flex min-h-0 flex-1 flex-col items-center justify-center',
  },
})
export class HealthFacilityLocationTab {
  public readonly healthFacility = input.required<HealthFacility>();
}
