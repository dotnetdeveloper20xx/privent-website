import { Component, input } from '@angular/core';
import { WayToWork } from '../content/how-we-work';

/** Ways of working side by side, with their answers lined up so they can be compared. */
@Component({
  selector: 'app-ways-to-work',
  template: `
    @for (way of ways(); track way.title) {
      <div
        class="overflow-hidden rounded-card border border-line bg-white nav:row-span-6 nav:grid nav:grid-rows-subgrid nav:gap-0"
      >
        <h3 class="navy-field px-6 py-5 text-[21px] text-white">{{ way.title }}</h3>
        <dl class="contents">
          @for (term of way.terms; track term.label) {
            <div class="flex flex-col gap-0.5 border-t border-line px-6 py-4 first:border-t-0">
              <dt class="text-muted">{{ term.label }}</dt>
              <dd class="text-[17px] leading-[1.45] font-medium text-body">{{ term.text }}</dd>
            </div>
          }
        </dl>
      </div>
    }
  `,
  host: {
    class: 'grid gap-6 nav:grid-flow-col nav:auto-cols-fr nav:grid-rows-[repeat(6,auto)]',
  },
})
export class WaysToWork {
  readonly ways = input.required<readonly WayToWork[]>();
}
