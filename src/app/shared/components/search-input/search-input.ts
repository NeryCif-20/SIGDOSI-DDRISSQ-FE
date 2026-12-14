import { Component, input, linkedSignal } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSearch, lucideX } from '@ng-icons/lucide';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmInputGroupImports } from '@spartan-ng/helm/input-group';
import { map, debounce, timer, Subject, filter } from 'rxjs';

@Component({
  imports: [HlmInputGroupImports, HlmInputImports, NgIcon],
  selector: 'sigdosi-search-input',
  styles: ``,
  templateUrl: './search-input.html',
  providers: [provideIcons({ lucideSearch, lucideX })],
})
export class SearchInput {
  public readonly placeholder = input('Buscar...');
  public readonly debounceMs = input(500);
  public readonly value = input.required<string>();

  protected readonly searchTerm = linkedSignal(() => this.value());

  private readonly interaction = new Subject<void>();

  public readonly valueChange = outputFromObservable(
    this.interaction.pipe(
      debounce(() => timer(this.debounceMs())),
      map(() => this.searchTerm().trim()),
      filter((value) => value !== this.value()),
    ),
  );

  protected onSearchTermChange(value: string) {
    if (value !== this.searchTerm()) {
      this.searchTerm.set(value);
      this.interaction.next();
    }
  }
}
