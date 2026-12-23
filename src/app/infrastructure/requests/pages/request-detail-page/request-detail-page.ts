import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideActivity,
  lucideArrowLeft,
  lucideBanknote,
  lucideBriefcase,
  lucideBrickWall,
  lucideCalendar,
  lucideCopy,
  lucideHospital,
  lucideIdCard,
  lucideLocate,
  lucideMail,
  lucideNetwork,
  lucidePencil,
  lucidePhone,
  lucideUser,
  lucideUserGroup,
  lucideNumbers,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmDialogService } from '@spartan-ng/helm/dialog';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSeparatorImports } from '@spartan-ng/helm/separator';
import { HlmTypographyImports } from '@spartan-ng/helm/typography';
import { injectQuery } from '@tanstack/angular-query';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { IdBadge } from '../../../../shared/components/id-badge/id-badge';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { RichTextViewer } from '../../../../shared/components/rich-text-viewer/rich-text-viewer';
import { PhoneNumberPipe } from '../../../../shared/pipes/phone-number-pipe';
import { RequestDialog } from '../../components/request-dialog/request-dialog';
import { RequestOptionsMenu } from '../../components/request-options-menu/request-options-menu';
import { RequestStatusBadge } from '../../components/request-status-badge/request-status-badge';
import { injectRequestQueries } from '../../queries/inject-request-queries';
import { injectPendingStatusRequestIds } from '../../queries/inject-request-status-mutations';
import { ManageRequestContext } from '../../types/request-types';

@Component({
  imports: [
    CurrencyPipe,
    DatePipe,
    RouterLink,
    NgIcon,
    NgScrollbarModule,
    HlmButtonImports,
    HlmCardImports,
    HlmItemImports,
    HlmScrollAreaImports,
    HlmSeparatorImports,
    HlmTypographyImports,
    IdBadge,
    PageHeader,
    PhoneNumberPipe,
    RequestOptionsMenu,
    RequestStatusBadge,
    RichTextViewer,
  ],
  selector: 'sigdosi-request-detail-page',
  styles: ``,
  templateUrl: './request-detail-page.html',
  providers: [
    provideIcons({
      lucideActivity,
      lucideArrowLeft,
      lucideBanknote,
      lucideBriefcase,
      lucideBrickWall,
      lucideCalendar,
      lucideCopy,
      lucideHospital,
      lucideIdCard,
      lucideLocate,
      lucideMail,
      lucideNetwork,
      lucidePencil,
      lucidePhone,
      lucideUser,
      lucideUserGroup,
      lucideNumbers,
    }),
  ],
})
export default class RequestDetailPage {
  public readonly id = input.required<string>();

  private readonly dialog = inject(HlmDialogService);
  private readonly requestQueries = injectRequestQueries();
  private readonly pendingIds = injectPendingStatusRequestIds();

  private readonly query = injectQuery(() => this.requestQueries.detail(this.id()));

  protected readonly request = computed(() => this.query.data()!);

  protected readonly isPending = computed(() => this.pendingIds().has(this.id()));

  protected openUpdateDialog() {
    this.dialog.open<void, ManageRequestContext>(RequestDialog, {
      context: { action: 'update', request: this.request() },
      showCloseButton: false,
      contentClass: 'sm:max-w-2xl',
    });
  }

  protected copyToClipboard(value: string) {
    navigator.clipboard.writeText(value);
  }
}
