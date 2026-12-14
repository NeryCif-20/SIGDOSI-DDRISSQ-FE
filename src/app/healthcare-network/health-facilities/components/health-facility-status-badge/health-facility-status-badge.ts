import { Component, computed, input } from '@angular/core';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { twMerge } from 'tailwind-merge';
import {
  HEALTH_FACILITY_STATUS_LABELS,
  HealthFacilityStatus,
} from '../../types/health-facility-types';

const HEALTH_FACILITY_STATUS_CLASSES: Record<HealthFacilityStatus, string> = {
  ACTIVE: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  UNDER_MAINTENANCE: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300',
  INACTIVE: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300',
};

@Component({
  imports: [HlmBadgeImports],
  selector: 'sigdosi-health-facility-status-badge',
  styles: ``,
  templateUrl: './health-facility-status-badge.html',
})
export class HealthFacilityStatusBadge {
  public readonly status = input.required<HealthFacilityStatus>();
  public readonly classes = input<string>();

  protected readonly label = computed(() => HEALTH_FACILITY_STATUS_LABELS[this.status()]);
  protected readonly finalClasses = computed(() =>
    twMerge('rounded-sm', HEALTH_FACILITY_STATUS_CLASSES[this.status()], this.classes()),
  );
}
