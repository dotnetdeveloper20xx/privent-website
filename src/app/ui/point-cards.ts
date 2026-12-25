import { Component, input } from '@angular/core';
import { Point } from '../content/point';
import { Copy } from './copy';
import { Icon } from './icon';

/** A row of cards, each with a title and a sentence or two. Set --fit to change the column width. */
@Component({
  selector: 'app-point-cards',
  imports: [Copy, Icon],
  template: `
    @for (point of points(); track point.title) {
      <div class="card flex flex-col gap-2.5">
        @if (point.icon; as icon) {
          <span class="mb-1 grid size-11 place-items-center rounded-control bg-tint text-brand">
            <app-icon [name]="icon" />
          </span>
        }
        <h3>{{ point.title }}</h3>
        <p class="text-muted"><app-copy [value]="point.text" /></p>
      </div>
    }
  `,
  host: { class: 'fit-grid gap-6' },
})
export class PointCards {
  readonly points = input.required<readonly Point[]>();
}
