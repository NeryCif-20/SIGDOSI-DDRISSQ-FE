import { Editor, Extensions } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import { isAllowedLink } from './link-util';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import { CharacterCount, Placeholder } from '@tiptap/extensions';
import { TextAlignExtension } from '../extensions/text-align-extension';

interface EditorExtensionsOptions {
  readonly placeholder: string;
  readonly characterLimit?: number;
}

export function createEditorExtensions(options: EditorExtensionsOptions): Extensions {
  return [
    StarterKit.configure({
      code: false,
      codeBlock: false,
      blockquote: false,
      heading: {
        levels: [1, 2, 3],
      },
      link: {
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
        defaultProtocol: 'https',
        protocols: ['mailto', 'tel'],
        HTMLAttributes: {
          target: '_blank',
          rel: 'noopener noreferrer nofollow',
        },
        isAllowedUri: (url, context) => context.defaultValidate(url) && isAllowedLink(url),
      },
    }),
    TextAlignExtension.configure({
      types: ['heading', 'paragraph'],
      alignments: ['left', 'center', 'right', 'justify'],
      defaultAlignment: null,
    }),
    Subscript,
    Superscript,
    Placeholder.configure({
      placeholder: options.placeholder,
    }),
    CharacterCount.configure({
      limit: options.characterLimit ?? null,
    }),
  ];
}

export function isEditorBlank(editor: Editor): boolean {
  let blank = true;
  editor.state.doc.descendants((node) => {
    if (!blank) return false;
    const meaningful = node.isText
      ? Boolean(node.text?.trim())
      : node.isLeaf && node.type.name !== 'hardBreak';
    if (meaningful) blank = false;
    return blank;
  });
  return blank;
}

export function getEditorValue(editor: Editor): string {
  return isEditorBlank(editor) ? '' : editor.getHTML();
}
