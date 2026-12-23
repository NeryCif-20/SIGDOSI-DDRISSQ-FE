import { Component, computed, input } from '@angular/core';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { twMerge } from 'tailwind-merge';
import { REQUEST_STATUS_LABELS, RequestStatus } from '../../types/request-types';

const REQUEST_STATUS_CLASSES: Record<RequestStatus, string> = {
  TO_DO: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300',
  IN_PROGRESS: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  DONE: 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300',
};

@Component({
  imports: [HlmBadgeImports],
  selector: 'sigdosi-request-status-badge',
  styles: ``,
  templateUrl: './request-status-badge.html',
})
export class RequestStatusBadge {
  public readonly status = input.required<RequestStatus>();

  protected readonly label = computed(() => REQUEST_STATUS_LABELS[this.status()]);
  protected readonly finalClasses = computed(() =>
    twMerge('rounded-sm', REQUEST_STATUS_CLASSES[this.status()]),
  );
}
