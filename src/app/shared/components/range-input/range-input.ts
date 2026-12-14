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
  public readonly debounceMs = input(500);
  public readonly disabled = input(false);

  protected readonly isDisabled = computed(
    () => this.disabled() || this.bounds().min >= this.bounds().max,
  );

  protected readonly selection = linkedSignal<number[]>(() => {
    const { min: minBound, max: maxBound } = this.bounds();
    const { min, max } = this.value();
    return [Math.max(min ?? minBound, minBound), Math.min(max ?? maxBound, maxBound)];
  });

  private readonly interaction = new Subject<void>();

  public readonly valueChange = outputFromObservable(
    this.interaction.pipe(
      debounce(() => timer(this.debounceMs())),
      map(() => {
        const [min, max] = this.selection();
        const { min: minBound, max: maxBound } = this.bounds();
        return { min: min === minBound ? null : min, max: max === maxBound ? null : max };
      }),
      filter(({ min, max }) => {
        const { min: minValue, max: maxValue } = this.value();
        return min !== minValue || max !== maxValue;
      }),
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
