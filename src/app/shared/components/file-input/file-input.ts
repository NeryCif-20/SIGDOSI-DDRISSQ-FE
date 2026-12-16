import { Component, computed, input, model, output } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { provideIcons } from '@ng-icons/core';
import { lucideFile, lucideX } from '@ng-icons/lucide';
import { HlmButtonGroupImports } from '@spartan-ng/helm/button-group';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { AttachmentItem } from '../attachment-item/attachment-item';

@Component({
  imports: [
    HlmButtonGroupImports,
    HlmButtonImports,
    HlmInputImports,
    NgScrollbarModule,
    HlmScrollAreaImports,
    AttachmentItem,
  ],
  selector: 'sigdosi-file-input',
  styles: ``,
  host: { class: 'block w-full min-w-0' },
  templateUrl: './file-input.html',
  providers: [provideIcons({ lucideX, lucideFile })],
})
export class FileInput implements FormValueControl<File[]> {
  public readonly value = model<File[]>([]);
  public readonly disabled = input<boolean>(false);
  public readonly maxLength = input<number>();

  public readonly inputId = input<string>();
  public readonly accept = input<string>();

  public readonly touch = output();

  protected readonly maxFiles = computed(() => {
    const maxLength = this.maxLength();
    return !maxLength || maxLength < 0 ? 1 : maxLength;
  });

  protected readonly allowsMultipleFiles = computed(() => this.maxFiles() > 1);

  protected readonly canAddMore = computed(
    () => !this.disabled() && (this.maxFiles() === 1 || this.value().length < this.maxFiles()),
  );

  protected readonly placeholder = computed(() => {
    const value = this.value();
    if (value.length === 1) {
      return value[0].name;
    }
    return `${value.length} seleccionados`;
  });

  protected readonly remainingFiles = computed(() =>
    Math.max(0, this.maxFiles() - this.value().length),
  );

  protected onFilesSelection(fileInput: HTMLInputElement) {
    const picked = Array.from(fileInput.files ?? []);
    fileInput.value = '';
    if (!picked.length) {
      return;
    }
    if (!this.allowsMultipleFiles()) {
      this.value.set([picked[0]]);
    } else {
      const filesToAdd = picked.slice(0, this.remainingFiles());
      this.value.update((files) => [...files, ...filesToAdd]);
    }
    this.touch.emit();
  }

  protected onRemoved(source: File | string) {
    if (this.disabled() || !(source instanceof File)) {
      return;
    }
    this.value.update((files) => files.filter((file) => file !== source));
    this.touch.emit();
  }
}
