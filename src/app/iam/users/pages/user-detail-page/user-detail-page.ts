import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowLeft,
  lucideCircleUser,
  lucideCopy,
  lucideIdCard,
  lucideMail,
  lucidePencil,
  lucidePhone,
  lucideShieldUser,
} from '@ng-icons/lucide';
import { UserAvatar } from '../../components/user-avatar/user-avatar';
import { FullNamePipe } from '../../pipes/full-name-pipe';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmTypographyImports } from '@spartan-ng/helm/typography';
import { IdBadge } from '../../../../shared/components/id-badge/id-badge';
import { UserStatusBadge } from '../../components/user-status-badge/user-status-badge';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { HlmSeparatorImports } from '@spartan-ng/helm/separator';
import { PermissionSelector } from '../../../permissions/components/permission-selector/permission-selector';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { CuiPipe } from '../../pipes/cui-pipe';
import { PhoneNumberPipe } from '../../../../shared/pipes/phone-number-pipe';
import { UserDialogService } from '../../services/user-dialog-service';
import { injectQuery } from '@tanstack/angular-query';
import { injectUserQueries } from '../../queries/inject-user-queries';
import { AuthService } from '../../../auth/services/auth-service';

@Component({
  imports: [
    PageHeader,
    HlmTypographyImports,
    HlmButtonImports,
    HlmItemImports,
    HlmBadgeImports,
    HlmCardImports,
    HlmSeparatorImports,
    HlmScrollAreaImports,
    NgScrollbarModule,
    NgIcon,
    RouterLink,
    UserAvatar,
    FullNamePipe,
    IdBadge,
    UserStatusBadge,
    PermissionSelector,
    CuiPipe,
    PhoneNumberPipe,
  ],
  selector: 'sigdosi-user-detail-page',
  styles: ``,
  templateUrl: './user-detail-page.html',
  providers: [
    provideIcons({
      lucideArrowLeft,
      lucidePencil,
      lucideCircleUser,
      lucideIdCard,
      lucideMail,
      lucidePhone,
      lucideCopy,
      lucideShieldUser,
    }),
  ],
})
export default class UserDetailPage {
  public readonly id = input<string>();

  private readonly authService = inject(AuthService);
  private readonly userQueries = injectUserQueries();
  private readonly userDialog = inject(UserDialogService);

  private readonly query = injectQuery(() => this.userQueries.detail(this.id()));

  protected readonly user = computed(() =>
    this.id() ? this.query.data()! : this.authService.user()!,
  );
  protected readonly title = computed(() => (this.id() ? 'Datos del usuario' : 'Tus datos'));

  protected readonly permissionIds = computed(() =>
    this.user().role.permissions.map((permission) => permission.id),
  );

  protected openDialog() {
    this.userDialog.open({
      action: 'update',
      user: this.user(),
    });
  }

  protected copyToClipboard(value: string) {
    navigator.clipboard.writeText(value);
  }
}
