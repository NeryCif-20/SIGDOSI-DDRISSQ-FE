import { CdkDragHandle } from '@angular/cdk/drag-drop';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideBanknote,
  lucideCalendar,
  lucideDoorOpen,
  lucideGripVertical,
  lucideHospital,
  lucideMail,
  lucidePhone,
  lucideUser,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { toHealthFacilityLabel } from '../../../../../../healthcare-network/health-facilities/utils/health-facility-util';
import { PhoneNumberPipe } from '../../../../../../shared/pipes/phone-number-pipe';
import { RequestOptionsMenu } from '../../../../components/request-options-menu/request-options-menu';
import { Request, RequestStatus } from '../../../../types/request-types';

const STATUS_BORDER_CLASSES: Record<RequestStatus, string> = {
  TO_DO: 'border-l-yellow-500',
  IN_PROGRESS: 'border-l-blue-500',
  DONE: 'border-l-green-500',
};

@Component({
  imports: [
    CdkDragHandle,
    CurrencyPipe,
    DatePipe,
    PhoneNumberPipe,
    RouterLink,
    NgIcon,
    HlmButtonImports,
    HlmCardImports,
    HlmSpinnerImports,
    RequestOptionsMenu,
  ],
  selector: 'sigdosi-request-card',
  styles: ``,
  templateUrl: './request-card.html',
  providers: [
    provideIcons({
      lucideBanknote,
      lucideCalendar,
      lucideDoorOpen,
      lucideGripVertical,
      lucideHospital,
      lucideMail,
      lucidePhone,
      lucideUser,
    }),
  ],
  host: {
    class: 'block [&.cdk-drag-placeholder]:opacity-40 [&.cdk-drag-preview>hlm-card]:shadow-md',
  },
})
export class RequestCard {
  public readonly request = input.required<Request>();
  public readonly showHealthFacility = input.required<boolean>();
  public readonly pending = input.required<boolean>();

  protected readonly healthFacilityLabel = computed(() =>
    toHealthFacilityLabel(this.request().healthFacility),
  );

  protected readonly cardClasses = computed(
    () =>
      `bg-card dark:bg-muted border-l-4 ring-0 shadow-sm transition-[box-shadow,filter] hover:shadow-md dark:hover:brightness-110 dark:[&_button:hover]:bg-foreground/10 ${STATUS_BORDER_CLASSES[this.request().status]}`,
  );
}
