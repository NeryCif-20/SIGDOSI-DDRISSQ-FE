import { Component, computed, input, model, output } from '@angular/core';
import { FormValueControl, transformedValue } from '@angular/forms/signals';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMinus, lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmButtonGroupImports } from '@spartan-ng/helm/button-group';
import { HlmInputImports } from '@spartan-ng/helm/input';

@Component({
  imports: [HlmButtonGroupImports, HlmInputImports, HlmButtonImports, NgIcon],
  selector: 'sigdosi-number-input',
  styles: ``,
  templateUrl: './number-input.html',
  providers: [provideIcons({ lucidePlus, lucideMinus })],
})
export class NumberInput implements FormValueControl<number | null> {
  public readonly value = model.required<number | null>();
  public readonly disabled = input(false);
  public readonly min = input<number>();
  public readonly max = input<number>();

  public readonly inputId = input<string>();
  public readonly placeholder = input<string>('');
  public readonly step = input<number>(1);

  public readonly touch = output();

  protected readonly rawValue = transformedValue(this.value, {
    parse: (value) => {
      const parsed = value ? +value : null;
      return Number.isNaN(parsed)
        ? { error: { kind: 'parse', message: 'No es un número válido' } }
        : { value: parsed };
    },
    format: (value) => value?.toString() ?? '',
  });

  protected readonly canIncrease = computed(() => {
    const value = this.value();
    const max = this.max();
    return !this.disabled() && (value === null || max === undefined || value < max);
  });

  protected readonly canDecrease = computed(() => {
    const value = this.value();
    const min = this.min();
    return !this.disabled() && (value === null || min === undefined || value > min);
  });

  protected increase() {
    if (!this.canIncrease()) {
      return;
    }
    this.adjust(this.step());
  }

  protected decrease() {
    if (!this.canDecrease()) {
      return;
    }
    this.adjust(-this.step());
  }

  protected onKeyDown(event: KeyboardEvent) {
    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        this.increase();
        return;
      case 'ArrowDown':
        event.preventDefault();
        this.decrease();
        return;
    }
  }

  private adjust(delta: number) {
    const next = +((this.value() ?? 0) + delta).toPrecision(15);
    const min = this.min() ?? Number.MIN_SAFE_INTEGER;
    const max = this.max() ?? Number.MAX_SAFE_INTEGER;
    this.value.set(Math.min(max, Math.max(min, next)));
    this.touch.emit();
  }
}
