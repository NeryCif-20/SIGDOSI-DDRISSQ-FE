import { Component, computed, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis, lucideEye, lucidePencil } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { RouterLink } from '@angular/router';
import { UserDialogService } from '../../../../services/user-dialog-service';
import { injectQuery } from '@tanstack/angular-query';
import { injectUserQueries } from '../../../../queries/inject-user-queries';
import { AuthService } from '../../../../../auth/services/auth-service';

@Component({
  imports: [HlmDropdownMenuImports, HlmButtonImports, NgIcon, RouterLink],
  selector: 'sigdosi-users-options-cell',
  styles: ``,
  templateUrl: './users-options-cell.html',
  providers: [provideIcons({ lucideEllipsis, lucideEye, lucidePencil })],
})
export class UsersOptionsCell {
  public readonly id = input.required<string>();

  private readonly userQueries = injectUserQueries();
  private readonly authService = inject(AuthService);

  private readonly isOwn = computed(() => this.id() === this.authService.user()!.id);

  private readonly query = injectQuery(() => {
    return this.userQueries.detail(this.isOwn() ? this.id() : undefined);
  });

  protected readonly user = computed(() => {
    return this.isOwn() ? this.query.data()! : this.authService.user()!;
  });

  private readonly userDialog = inject(UserDialogService);

  protected openDialog() {
    this.userDialog.open({
      action: 'update',
      user: this.user(),
    });
  }
}
