import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideCircleCheck,
  lucideClock,
  lucideEllipsis,
  lucideEye,
  lucideLoaderCircle,
  lucidePencil,
  lucideTrash,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import {
  injectPendingStatusRequestIds,
  injectRequestStatusMutation,
} from '../../queries/inject-request-status-mutations';
import {
  ManageRequestContext,
  Request,
  REQUEST_STATUS_LABELS,
  REQUEST_STATUSES,
  RequestStatus,
} from '../../types/request-types';
import { RequestDialog } from '../request-dialog/request-dialog';

const REQUEST_STATUS_ICONS: Record<RequestStatus, string> = {
  TO_DO: 'lucideClock',
  IN_PROGRESS: 'lucideLoaderCircle',
  DONE: 'lucideCircleCheck',
};

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon, RouterLink],
  selector: 'sigdosi-request-options-menu',
  styles: ``,
  templateUrl: './request-options-menu.html',
  providers: [
    provideIcons({
      lucideCircleCheck,
      lucideClock,
      lucideEllipsis,
      lucideEye,
      lucideLoaderCircle,
      lucidePencil,
      lucideTrash,
    }),
  ],
})
export class RequestOptionsMenu {
  public readonly request = input.required<Request>();
  public readonly inDetail = input(false);

  private readonly dialog = inject(HlmDialogService);
  private readonly router = inject(Router);
  private readonly statusMutation = injectRequestStatusMutation();
  private readonly pendingIds = injectPendingStatusRequestIds();

  protected readonly statusLabels = REQUEST_STATUS_LABELS;
  protected readonly statusIcons = REQUEST_STATUS_ICONS;

  protected readonly isPending = computed(() => this.pendingIds().has(this.request().id));

  protected readonly targetStatuses = computed(() =>
    REQUEST_STATUSES.filter((status) => status !== this.request().status),
  );

  protected changeStatus(status: RequestStatus) {
    this.statusMutation.mutate({ request: this.request(), status });
  }

  protected openUpdateDialog() {
    this.dialog.open<void, ManageRequestContext>(RequestDialog, {
      context: { action: 'update', request: this.request() },
      showCloseButton: false,
      contentClass: 'sm:max-w-2xl',
    });
  }

  protected openDeleteDialog() {
    this.dialog.open<void, ManageRequestContext>(RequestDialog, {
      context: {
        action: 'delete',
        request: this.request(),
        onDeleted: this.inDetail() ? () => this.router.navigate(['/requests']) : undefined,
      },
      showCloseButton: false,
    });
  }
}
