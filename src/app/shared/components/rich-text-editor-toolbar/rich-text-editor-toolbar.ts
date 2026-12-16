import { Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideAlignCenter,
  lucideAlignJustify,
  lucideAlignLeft,
  lucideAlignRight,
  lucideBold,
  lucideItalic,
  lucideList,
  lucideListOrdered,
  lucideMinus,
  lucideRedo2,
  lucideRemoveFormatting,
  lucideStrikethrough,
  lucideSubscript,
  lucideSuperscript,
  lucideUnderline,
  lucideUndo2,
} from '@ng-icons/lucide';
import { Editor } from '@tiptap/core';
import { HlmSelectImports } from '@spartan-ng/helm/select';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmToggleImports } from '@spartan-ng/helm/toggle';
import { RichTextEditorLinkPopover } from '../rich-text-editor-link-popover/rich-text-editor-link-popover';
import { HlmSeparatorImports } from '@spartan-ng/helm/separator';

interface ToolbarAction {
  id: string;
  label: string;
  icon: string;
  run: (editor: Editor) => boolean;
  isActive?: (editor: Editor) => boolean;
  isDisabled?: (editor: Editor) => boolean;
}

const TOOLBAR_GROUPS: readonly (readonly ToolbarAction[])[] = [
  [
    {
      id: 'undo',
      label: 'Deshacer',
      icon: 'lucideUndo2',
      run: (editor) => editor.chain().focus().undo().run(),
      isDisabled: (editor) => !editor.can().undo(),
    },
    {
      id: 'redo',
      label: 'Rehacer',
      icon: 'lucideRedo2',
      run: (editor) => editor.chain().focus().redo().run(),
      isDisabled: (editor) => !editor.can().redo(),
    },
  ],
  [
    {
      id: 'bold',
      label: 'Negrita',
      icon: 'lucideBold',
      run: (editor) => editor.chain().focus().toggleBold().run(),
      isActive: (editor) => editor.isActive('bold'),
      isDisabled: (editor) => !editor.can().toggleBold(),
    },
    {
      id: 'italic',
      label: 'Cursiva',
      icon: 'lucideItalic',
      run: (editor) => editor.chain().focus().toggleItalic().run(),
      isActive: (editor) => editor.isActive('italic'),
      isDisabled: (editor) => !editor.can().toggleItalic(),
    },
    {
      id: 'underline',
      label: 'Subrayado',
      icon: 'lucideUnderline',
      run: (editor) => editor.chain().focus().toggleUnderline().run(),
      isActive: (editor) => editor.isActive('underline'),
      isDisabled: (editor) => !editor.can().toggleUnderline(),
    },
    {
      id: 'strike',
      label: 'Tachado',
      icon: 'lucideStrikethrough',
      run: (editor) => editor.chain().focus().toggleStrike().run(),
      isActive: (editor) => editor.isActive('strike'),
      isDisabled: (editor) => !editor.can().toggleStrike(),
    },
  ],
  [
    {
      id: 'superscript',
      label: 'Superíndice',
      icon: 'lucideSuperscript',
      run: (editor) => editor.chain().focus().toggleSuperscript().run(),
      isActive: (editor) => editor.isActive('superscript'),
      isDisabled: (editor) => !editor.can().toggleSuperscript(),
    },
    {
      id: 'subscript',
      label: 'Subíndice',
      icon: 'lucideSubscript',
      run: (editor) => editor.chain().focus().toggleSubscript().run(),
      isActive: (editor) => editor.isActive('subscript'),
      isDisabled: (editor) => !editor.can().toggleSubscript(),
    },
  ],
  [
    {
      id: 'bulletList',
      label: 'Lista desordenada',
      icon: 'lucideList',
      run: (editor) => editor.chain().focus().toggleBulletList().run(),
      isActive: (editor) => editor.isActive('bulletList'),
      isDisabled: (editor) => !editor.can().toggleBulletList(),
    },
    {
      id: 'orderedList',
      label: 'Lista ordenada',
      icon: 'lucideListOrdered',
      run: (editor) => editor.chain().focus().toggleOrderedList().run(),
      isActive: (editor) => editor.isActive('orderedList'),
      isDisabled: (editor) => !editor.can().toggleOrderedList(),
    },
    {
      id: 'horizontalRule',
      label: 'Separador horizontal',
      icon: 'lucideMinus',
      run: (editor) => editor.chain().focus().setHorizontalRule().run(),
      isDisabled: (editor) => !editor.can().setHorizontalRule(),
    },
  ],
  [
    ...(
      [
        ['left', 'Izquierda', 'lucideAlignLeft'],
        ['center', 'Centrado', 'lucideAlignCenter'],
        ['right', 'Derecha', 'lucideAlignRight'],
        ['justify', 'Justificado', 'lucideAlignJustify'],
      ] as const
    ).map(([alignment, label, icon]) => ({
      id: `align-${alignment}`,
      label,
      icon,
      run: (editor: Editor) => editor.chain().focus().setTextAlign(alignment).run(),
      isActive: (editor: Editor) => editor.isActive({ textAlign: alignment }),
      isDisabled: (editor: Editor) => !editor.can().setTextAlign(alignment),
    })),
  ],
  [
    {
      id: 'clearFormatting',
      label: 'Eliminar formato',
      icon: 'lucideRemoveFormatting',
      run: (editor) => editor.chain().focus().unsetAllMarks().clearNodes().unsetTextAlign().run(),
    },
  ],
];

@Component({
  imports: [
    HlmSelectImports,
    HlmButtonImports,
    HlmToggleImports,
    NgIcon,
    RichTextEditorLinkPopover,
    HlmSeparatorImports,
  ],
  selector: 'sigdosi-rich-text-editor-toolbar',
  styles: ``,
  templateUrl: './rich-text-editor-toolbar.html',
  providers: [
    provideIcons({
      lucideBold,
      lucideItalic,
      lucideUnderline,
      lucideStrikethrough,
      lucideUndo2,
      lucideRedo2,
      lucideList,
      lucideListOrdered,
      lucideMinus,
      lucideSuperscript,
      lucideSubscript,
      lucideAlignLeft,
      lucideAlignCenter,
      lucideAlignRight,
      lucideAlignJustify,
      lucideRemoveFormatting,
    }),
  ],
})
export class RichTextEditorToolbar {
  public readonly editor = input.required<Editor>();
  public readonly revision = input.required<number>();

  protected readonly actions = computed(() => {
    this.revision();
    const editor = this.editor();
    return TOOLBAR_GROUPS.map((group) =>
      group.map((action) => ({
        ...action,
        pressed: action.isActive?.(editor) ?? false,
        disabled: !editor.isEditable || (action.isDisabled?.(editor) ?? false),
      })),
    );
  });

  protected readonly blockType = computed(() => {
    this.revision();
    const editor = this.editor();
    for (let level = 1; level <= 3; level++) {
      if (editor.isActive('heading', { level })) {
        return `h${level}`;
      }
    }
    return 'paragraph';
  });

  protected execute(action: ToolbarAction) {
    const editor = this.editor();
    if (!editor.isEditable) {
      return;
    }
    if (action.isDisabled && action.isDisabled(editor)) {
      return;
    }
    action.run(editor);
  }

  protected onBlockTypeChange(value: string) {
    const editor = this.editor();
    if (!editor.isEditable) {
      return;
    }
    const chain = editor.chain().focus();
    if (value === 'paragraph') {
      chain.setParagraph().run();
    } else if (/^h[1-3]$/.test(value)) {
      const level = Number(value.slice(1)) as 1 | 2 | 3;
      chain.setHeading({ level }).run();
    }
  }

  protected readonly blockTypeLabel = (value: string): string => {
    return value === 'paragraph' ? 'Párrafo' : `Encabezado ${value.slice(1)}`;
  };
}
