import { Component, input } from '@angular/core';
import { Point } from '../content/point';
import { Copy } from './copy';

/** One card with a line per point: title on the left, explanation on the right. */
@Component({
  selector: 'app-point-rows',
  imports: [Copy],
  template: `
    @for (point of points(); track point.title) {
      <div
        class="fit-grid gap-x-10 gap-y-1.5 border-t border-line py-[clamp(12px,1.4vw,18px)] first:border-t-0"
      >
        <h3>{{ point.title }}</h3>
        <p class="text-muted"><app-copy [value]="point.text" /></p>
      </div>
    }
  `,
  host: { class: 'card block py-1.5!' },
})
export class PointRows {
  readonly points = input.required<readonly Point[]>();
}
