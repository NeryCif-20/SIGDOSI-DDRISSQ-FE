import { Component, computed, input, linkedSignal } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmSliderImports } from '@spartan-ng/helm/slider';
import { debounce, filter, map, Subject, timer } from 'rxjs';
import { Range } from '../../types/range-types';

@Component({
  imports: [HlmFieldImports, HlmSliderImports],
  selector: 'sigdosi-range-input',
  styles: ``,
  templateUrl: './range-input.html',
})
export class RangeInput {
  public readonly bounds = input.required<Range<number>>();
  public readonly value = input.required<Range<number | null>>();
  public readonly label = input.required<string>();
  public readonly step = input(1);
  public readonly debounceMs = input(300);
  public readonly disabled = input(false);

  protected readonly isDisabled = computed(
    () => this.disabled() || this.bounds().min >= this.bounds().max,
  );

  protected readonly selection = linkedSignal<number[]>(() => {
    const { min: boundMin, max: boundMax } = this.bounds();
    const { min, max } = this.value();
    return [Math.max(min ?? boundMin, boundMin), Math.min(max ?? boundMax, boundMax)];
  });

  private readonly interaction = new Subject<void>();

  public readonly valueChange = outputFromObservable(
    this.interaction.pipe(
      debounce(() => timer(this.debounceMs())),
      map((): Range<number | null> => {
        const { min: boundMin, max: boundMax } = this.bounds();
        const [min, max] = this.selection();
        return { min: min === boundMin ? null : min, max: max === boundMax ? null : max };
      }),
      filter(({ min, max }) => min !== this.value().min || max !== this.value().max),
    ),
  );

  protected onSelectionChange([min, max]: number[]) {
    const [currentMin, currentMax] = this.selection();
    if (min !== currentMin || max !== currentMax) {
      this.selection.set([min, max]);
      this.interaction.next();
    }
  }
}
