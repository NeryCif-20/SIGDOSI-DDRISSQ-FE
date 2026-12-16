import { Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideImagePlus, lucideImages, lucideRefreshCw, lucideTrash } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCarouselImports } from '@spartan-ng/helm/carousel';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmTypographyImports } from '@spartan-ng/helm/typography';
import { toast } from '@spartan-ng/brain/sonner';
import { injectMutation, injectQuery, QueryClient } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { healthFacilityImageKeys } from '../../../../queries/health-facility-image-keys';
import { HealthFacilityImageApiService } from '../../../../services/health-facility-image-api-service';
import { injectHealthFacilityImageQueries } from '../../../../queries/inject-health-facility-image-queries';
import { HealthFacilityImageItem } from './components/health-facility-image-item/health-facility-image-item';

@Component({
  imports: [
    HlmButtonImports,
    HlmCarouselImports,
    HlmEmptyImports,
    HlmSkeletonImports,
    HlmSpinnerImports,
    HlmTypographyImports,
    NgIcon,
    HealthFacilityImageItem,
  ],
  selector: 'sigdosi-health-facility-images-tab',
  styles: ``,
  templateUrl: './health-facility-images-tab.html',
  providers: [provideIcons({ lucideImagePlus, lucideImages, lucideRefreshCw, lucideTrash })],
  host: {
    class: 'flex min-h-0 flex-1 flex-col items-center justify-center',
  },
})
export class HealthFacilityImagesTab {
  public readonly id = input.required<string>();

  private readonly healthFacilityImageQueries = injectHealthFacilityImageQueries();

  private readonly queryClient = inject(QueryClient);
  private readonly healthFacilityImageApiService = inject(HealthFacilityImageApiService);

  protected readonly deleteMutation = injectMutation(() => ({
    mutationFn: (imageId: string) =>
      firstValueFrom(this.healthFacilityImageApiService.delete(this.id(), imageId)),
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: healthFacilityImageKeys.list(this.id()) });
      toast.success('Imagen eliminada correctamente');
    },
  }));

  protected readonly query = injectQuery(() => this.healthFacilityImageQueries.list(this.id()));
}
