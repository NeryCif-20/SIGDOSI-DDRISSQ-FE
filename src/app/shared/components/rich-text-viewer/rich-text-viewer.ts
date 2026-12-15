import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'sigdosi-rich-text-viewer',
  styles: ``,
  templateUrl: './rich-text-viewer.html',
})
export class RichTextViewer {
  public readonly content = input.required<string>();
}
