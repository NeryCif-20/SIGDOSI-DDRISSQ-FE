import TextAlign from '@tiptap/extension-text-align';

export const TextAlignExtension = TextAlign.extend({
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          textAlign: {
            default: this.options.defaultAlignment,
            parseHTML: (element: HTMLElement) => {
              const alignment = this.options.alignments.find((alignment) =>
                element.classList.contains(`text-${alignment}`),
              );
              return alignment ?? this.options.defaultAlignment;
            },
            renderHTML: (attributes) => {
              const alignment = attributes['textAlign'];
              if (!alignment || !this.options.alignments.includes(alignment)) {
                return {};
              }
              return {
                class: `text-${alignment}`,
              };
            },
          },
        },
      },
    ];
  },
});
