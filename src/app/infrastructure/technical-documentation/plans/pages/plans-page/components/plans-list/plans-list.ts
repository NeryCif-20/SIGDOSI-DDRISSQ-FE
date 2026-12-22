import { Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFileText } from '@ng-icons/lucide';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { AttachmentItem } from '../../../../../../../shared/components/attachment-item/attachment-item';
import { Plan } from '../../../../types/plan-types';
import { PlanOptionsCell } from '../plan-options-cell/plan-options-cell';

@Component({
  imports: [
    HlmAccordionImports,
    HlmBadgeImports,
    HlmCardImports,
    HlmEmptyImports,
    NgIcon,
    AttachmentItem,
    PlanOptionsCell,
  ],
  selector: 'sigdosi-plans-list',
  styles: ``,
  templateUrl: './plans-list.html',
  providers: [provideIcons({ lucideFileText })],
})
export class PlansList {
  public readonly healthFacilityId = input.required<string>();
  public readonly plans = input.required<Plan[]>();
}
