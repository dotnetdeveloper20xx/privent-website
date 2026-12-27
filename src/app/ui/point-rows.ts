import { Component, input } from '@angular/core';
import { Point } from '../content/point';

/** One card with a line per point: title on the left, explanation on the right. */
@Component({
  selector: 'app-point-rows',
  template: `
    @for (point of points(); track point.title) {
      <div
        class="fit-grid grow content-center gap-x-10 gap-y-1.5 border-t border-line py-[clamp(0.75rem,1.4vw,1.125rem)] first:border-t-0"
      >
        <h3>{{ point.title }}</h3>
        <p class="text-muted">{{ point.text }}</p>
      </div>
    }
  `,
  host: { class: 'card flex flex-col py-1.5!' },
})
export class PointRows {
  readonly points = input.required<readonly Point[]>();
}
