import {
  Component,
  computed,
  DestroyRef,
  effect,
  HostAttributeToken,
  inject,
  input,
  model,
  OnInit,
  output,
  signal,
  untracked,
  ViewEncapsulation,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { Editor } from '@tiptap/core';
import { TiptapEditorDirective } from 'ngx-tiptap';
import { createEditorExtensions, getEditorValue } from '../../utils/rich-text-editor-util';
import { RichTextEditorToolbar } from '../rich-text-editor-toolbar/rich-text-editor-toolbar';

@Component({
  imports: [TiptapEditorDirective, RichTextEditorToolbar],
  selector: 'sigdosi-rich-text-editor',
  styles: ``,
  templateUrl: './rich-text-editor.html',
  encapsulation: ViewEncapsulation.None,
  host: {
    role: 'group',
  },
})
export class RichTextEditor implements FormValueControl<string>, OnInit {
  public readonly value = model.required<string>();
  public readonly disabled = input(false);
  public readonly readonly = input(false);
  public readonly invalid = input(false);

  public readonly placeholder = input('Escribe algo...');
  public readonly characterLimit = input<number>();
  public readonly showCounter = input(true);

  public readonly touch = output();

  private readonly destroyRef = inject(DestroyRef);
  private readonly editorAttributes: Record<string, string> = {
    class: 'rich-text-content',
    'aria-multiline': 'true',
    ...this.hostAttribute('aria-label'),
    ...this.hostAttribute('aria-labelledby'),
  };

  protected readonly editor = signal<Editor | null>(null);
  protected readonly revision = signal(0);

  protected readonly editable = computed(() => !this.disabled() && !this.readonly());

  protected readonly characters = computed(() => {
    this.revision();
    return this.editor()?.storage['characterCount']?.characters() ?? 0;
  });

  protected readonly words = computed(() => {
    this.revision();
    return this.editor()?.storage['characterCount']?.words() ?? 0;
  });

  ngOnInit(): void {
    const editor = this.createEditor();
    this.editor.set(editor);
  }

  constructor() {
    effect(() => {
      const editor = this.editor();
      const value = this.value();
      if (!editor || editor.isDestroyed) return;
      untracked(() => {
        const currentValue = getEditorValue(editor);
        if (currentValue === value) return;
        editor.commands.setContent(value, {
          emitUpdate: false,
        });
      });
    });
    effect(() => {
      const editor = this.editor();
      const editable = this.editable();
      if (!editor || editor.isDestroyed) return;
      untracked(() => {
        if (editor.isEditable === editable) return;
        editor.setEditable(editable, false);
      });
    });
    effect(() => {
      const editor = this.editor();
      const attributes: Record<string, string> = { ...this.editorAttributes };
      if (this.disabled()) attributes['aria-disabled'] = 'true';
      if (this.readonly()) attributes['aria-readonly'] = 'true';
      if (this.invalid()) attributes['aria-invalid'] = 'true';
      if (!editor || editor.isDestroyed) return;
      untracked(() => {
        editor.setOptions({
          editorProps: {
            attributes,
          },
        });
      });
    });
    this.destroyRef.onDestroy(() => {
      this.editor()?.destroy();
    });
  }

  private hostAttribute(name: string): Record<string, string> {
    const value = inject(new HostAttributeToken(name), { optional: true });
    return value ? { [name]: value } : {};
  }

  private createEditor(): Editor {
    return new Editor({
      extensions: createEditorExtensions({
        placeholder: this.placeholder(),
        characterLimit: this.characterLimit(),
      }),
      content: this.value(),
      editable: this.editable(),
      editorProps: {
        attributes: this.editorAttributes,
      },
      onUpdate: ({ editor }) => {
        this.value.set(getEditorValue(editor));
      },
      onTransaction: () => {
        this.revision.update((value) => value + 1);
      },
      onBlur: () => this.touch.emit(),
    });
  }
}
