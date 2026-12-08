import { Directive } from '@angular/core';
import { classes } from '@spartan-ng/helm/utils';
import { provideScrollbarOptions } from 'ngx-scrollbar';

@Directive({
  selector: 'ng-scrollbar[hlm],ng-scrollbar[hlmScrollbar]',
  exportAs: 'hlmScrollArea',
  providers: [
    provideScrollbarOptions({ visibility: 'hover', withButtons: true, appearance: 'compact' }),
  ],
  host: {
    'data-slot': 'scroll-area',
    '[style.--scrollbar-thumb-color]': '"var(--border)"',
    '[style.--scrollbar-thumb-hover-color]': '"var(--border)"',
    '[style.--scrollbar-track-color]': '"transparent"',
    '[style.--scrollbar-track-thickness]': '"12px"',
    '[style.--scrollbar-track-offset]': '"4px"',
    '[style.--scrollbar-hover-opacity-transition-leave-delay]': '"0s"',
    '[style.--scrollbar-hover-opacity-transition-leave-duration]': '"0.25s"',
  },
})
export class HlmScrollArea {
  constructor() {
    classes(() => 'rounded-md [--scrollbar-thumb-shape:9999px] block');
  }
}
