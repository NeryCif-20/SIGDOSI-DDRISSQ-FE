import { Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideActivity,
  lucideBuilding2,
  lucideCopy,
  lucideExpand,
  lucideFileText,
  lucideHospital,
  lucideLandPlot,
  lucideLocate,
  lucideNetwork,
  lucideRuler,
  lucideScale,
  lucideUserGroup,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { HlmSeparatorImports } from '@spartan-ng/helm/separator';
import { HlmTypographyImports } from '@spartan-ng/helm/typography';
import { IdBadge } from '../../../../../../shared/components/id-badge/id-badge';
import { HealthFacilityStatusBadge } from '../../../../components/health-facility-status-badge/health-facility-status-badge';
import {
  HealthFacility,
  PROPERTY_STATUS_LABELS,
  PROPERTY_TENURE_LABELS,
} from '../../../../types/health-facility-types';
import { RichTextViewer } from '../../../../../../shared/components/rich-text-viewer/rich-text-viewer';

@Component({
  imports: [
    HlmTypographyImports,
    HlmButtonImports,
    HlmItemImports,
    HlmCardImports,
    HlmSeparatorImports,
    NgIcon,
    IdBadge,
    HealthFacilityStatusBadge,
    RichTextViewer,
  ],
  selector: 'sigdosi-health-facility-general-tab',
  styles: ``,
  templateUrl: './health-facility-general-tab.html',
  providers: [
    provideIcons({
      lucideCopy,
      lucideHospital,
      lucideBuilding2,
      lucideActivity,
      lucideNetwork,
      lucideLocate,
      lucideUserGroup,
      lucideLandPlot,
      lucideRuler,
      lucideExpand,
      lucideFileText,
      lucideScale,
    }),
  ],
})
export class HealthFacilityGeneralTab {
  public readonly healthFacility = input.required<HealthFacility>();

  protected readonly propertyTenureLabels = PROPERTY_TENURE_LABELS;
  protected readonly propertyStatusLabels = PROPERTY_STATUS_LABELS;

  protected readonly name = computed(() => {
    const { community } = this.healthFacility();
    return `${community.riss.dms.name} > ${community.riss.name} > ${community.name}`;
  });

  protected readonly coordinates = computed(() => {
    const location = this.healthFacility().location;
    return location ? `${location.coordinates[1]}, ${location.coordinates[0]}` : null;
  });

  protected copyToClipboard(value: string) {
    navigator.clipboard.writeText(value);
  }
}
