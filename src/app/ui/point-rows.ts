import { Component, input } from '@angular/core';
import { Point } from '../content/point';

/**
 * One card with a line per point: title on the left, explanation close beside it. A very wide card
 * shows two points on a line, so that the text fills the card and its lines stay short to read.
 */
@Component({
  selector: 'app-point-rows',
  template: `
    <div
      class="flex grow flex-col @min-[80rem]:grid @min-[80rem]:grid-cols-2 @min-[80rem]:gap-x-14"
    >
      @for (point of points(); track point.title) {
        <div
          class="fit-grid grow content-center gap-x-10 gap-y-1.5 border-t border-line py-[clamp(0.75rem,1.4vw,1.125rem)] first:border-t-0 @min-[48rem]:grid-cols-[13rem_1fr] @min-[80rem]:content-start @min-[80rem]:nth-2:border-t-0"
        >
          <h3>{{ point.title }}</h3>
          <p class="text-muted">{{ point.text }}</p>
        </div>
      }
    </div>
  `,
  host: { class: 'card @container flex flex-col py-1.5!' },
})
export class PointRows {
  readonly points = input.required<readonly Point[]>();
}
