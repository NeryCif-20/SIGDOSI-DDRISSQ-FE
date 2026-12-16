import { Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideImageOff } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { injectQuery } from '@tanstack/angular-query';
import { injectFileQueries } from '../../../../../../../../shared/queries/inject-file-queries';

@Component({
  imports: [HlmSkeletonImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-health-facility-image-item',
  styles: ``,
  templateUrl: './health-facility-image-item.html',
  providers: [provideIcons({ lucideImageOff })],
})
export class HealthFacilityImageItem {
  public readonly path = input.required<string>();
  public readonly alt = input.required<string>();

  private readonly fileQueries = injectFileQueries();

  protected readonly query = injectQuery(() => this.fileQueries.access(this.path()));
}
