import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup } from '@angular/cdk/drag-drop';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { Component, computed, input } from '@angular/core';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { NgScrollbarModule } from 'ngx-scrollbar';
import {
  injectPendingStatusRequestIds,
  injectRequestStatusMutation,
} from '../../../../queries/inject-request-status-mutations';
import {
  Request,
  REQUEST_STATUS_LABELS,
  REQUEST_STATUSES,
  RequestStatus,
} from '../../../../types/request-types';
import { RequestCard } from '../request-card/request-card';

@Component({
  imports: [
    CdkDrag,
    CdkDropList,
    CdkDropListGroup,
    CdkScrollable,
    HlmScrollAreaImports,
    NgScrollbarModule,
    HlmBadgeImports,
    HlmSkeletonImports,
    RequestCard,
  ],
  selector: 'sigdosi-requests-board',
  styles: ``,
  templateUrl: './requests-board.html',
  host: { class: 'block min-w-0' },
})
export class RequestsBoard {
  public readonly requests = input.required<Request[] | undefined>();
  public readonly showHealthFacility = input.required<boolean>();

  private readonly statusMutation = injectRequestStatusMutation();
  protected readonly pendingIds = injectPendingStatusRequestIds();

  protected readonly columns = computed(() => {
    const requests = this.requests();
    return REQUEST_STATUSES.map((status) => ({
      status,
      label: REQUEST_STATUS_LABELS[status],
      requests: requests?.filter((request) => request.status === status),
    }));
  });

  protected onDrop({
    previousContainer,
    container,
    item,
  }: CdkDragDrop<RequestStatus, RequestStatus, Request>) {
    if (previousContainer === container) {
      return;
    }
    this.statusMutation.mutate({ request: item.data, status: container.data });
  }
}
