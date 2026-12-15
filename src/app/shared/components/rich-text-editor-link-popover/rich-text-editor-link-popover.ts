import { Component, computed, input, signal } from '@angular/core';
import { provideIcons, NgIcon } from '@ng-icons/core';
import { lucideLink, lucideUnlink } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmPopoverImports } from '@spartan-ng/helm/popover';
import { Editor } from '@tiptap/core';
import { Node } from '@tiptap/pm/model';
import { normalizeLink } from '../../utils/link-util';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { BrnOverlayState } from '@spartan-ng/brain/overlay';

interface LinkSelection {
  readonly from: number;
  readonly to: number;
  readonly doc: Node;
}

let nextId = 0;

@Component({
  imports: [HlmButtonImports, HlmFieldImports, HlmPopoverImports, NgIcon, HlmInputImports],
  selector: 'sigdosi-rich-text-editor-link-popover',
  styles: ``,
  templateUrl: './rich-text-editor-link-popover.html',
  providers: [
    provideIcons({
      lucideLink,
      lucideUnlink,
    }),
  ],
})
export class RichTextEditorLinkPopover {
  public readonly editor = input.required<Editor>();
  public readonly revision = input.required<number>();

  protected readonly urlId = `rich-text-link-url-${nextId++}`;
  protected readonly state = signal<BrnOverlayState>('closed');
  protected readonly url = signal('');
  protected readonly error = signal<string | null>(null);

  private selection: LinkSelection | null = null;

  protected readonly editing = signal(false);

  protected readonly isActive = computed(() => {
    this.revision();
    return this.editor().isActive('link');
  });

  protected readonly isDisabled = computed(() => {
    this.revision();
    const editor = this.editor();
    return !editor.isEditable || !editor.can().setLink({ href: 'https://example.com' });
  });

  protected readonly normalizedUrl = computed(() => normalizeLink(this.url()));

  protected onStateChange(state: BrnOverlayState) {
    this.state.set(state);
    if (state === 'open') {
      this.prepare();
    } else {
      this.reset();
    }
  }

  private prepare() {
    const editor = this.editor();
    const { from, to } = editor.state.selection;
    this.selection = { from, to, doc: editor.state.doc };
    const active = editor.isActive('link');
    this.editing.set(active);
    this.url.set(active ? (editor.getAttributes('link')['href'] ?? '') : '');
    this.error.set(null);
  }

  protected updateUrl(value: string) {
    this.url.set(value);
    this.error.set(null);
  }

  protected apply() {
    const editor = this.editor();
    const selection = this.selection;
    const href = this.normalizedUrl();
    if (!editor.isEditable || !selection) return;
    if (!href) {
      this.error.set('Introduce una URL válida.');
      return;
    }
    if (editor.state.doc !== selection.doc) {
      this.error.set('El contenido cambió. Vuelve a abrir el enlace.');
      return;
    }
    const { from, to } = selection;
    const chain = editor.chain().focus().setTextSelection({ from, to });
    let success: boolean;
    if (this.editing() && from === to) {
      success = chain.extendMarkRange('link').setLink({ href }).run();
    } else if (from !== to) {
      success = chain.setLink({ href }).run();
    } else {
      success = chain
        .insertContent({
          type: 'text',
          text: href,
          marks: [
            {
              type: 'link',
              attrs: { href },
            },
          ],
        })
        .run();
    }
    if (success) {
      this.close();
    } else {
      this.error.set('No se pudo aplicar el enlace.');
    }
  }

  protected remove(): void {
    const editor = this.editor();
    const selection = this.selection;
    if (!editor.isEditable || !selection) return;
    if (editor.state.doc !== selection.doc) {
      this.error.set('El contenido cambió. Vuelve a abrir el enlace.');
      return;
    }
    const { from, to } = selection;
    const chain = editor.chain().focus().setTextSelection({ from, to });
    if (from === to) {
      chain.extendMarkRange('link');
    }
    const success = chain.unsetLink().run();
    if (success) {
      this.close();
    } else {
      this.error.set('No se pudo eliminar el enlace.');
    }
  }

  protected close(): void {
    this.state.set('closed');
    this.reset();
  }

  private reset(): void {
    this.selection = null;
    this.url.set('');
    this.error.set(null);
    this.editing.set(false);
  }
}
