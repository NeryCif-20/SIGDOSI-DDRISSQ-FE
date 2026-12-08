import { Component, computed, input, model, output, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEye, lucideEyeOff } from '@ng-icons/lucide';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { Autofocus } from '../../directives/autofocus';
import { FormValueControl } from '@angular/forms/signals';

@Component({
  imports: [HlmInputGroupImports, NgIcon, Autofocus],
  selector: 'sigdosi-password-input',
  styles: ``,
  templateUrl: './password-input.html',
  providers: [provideIcons({ lucideEye, lucideEyeOff })],
})
export class PasswordInput implements FormValueControl<string> {
  public readonly value = model<string>('');
  public readonly disabled = input<boolean>(false);

  public readonly inputId = input<string>();
  public readonly placeholder = input<string>();
  public readonly autocomplete = input<string>();
  public readonly sigdosiAutofocus = input<boolean | string>(false);
  public readonly readonly = input<boolean>(false);

  public readonly touch = output();

  protected readonly _type = signal<'text' | 'password'>('password');

  protected readonly icon = computed(() =>
    this.type() === 'password' ? 'lucideEye' : 'lucideEyeOff',
  );

  protected readonly type = this._type.asReadonly();

  public toggleVisibility() {
    this._type.update((current) => (current === 'password' ? 'text' : 'password'));
    this.touch.emit();
  }
}
