import { Component, input } from '@angular/core';
import { WayToWork } from '../content/how-we-work';
import { Icon } from './icon';

/** Ways of working side by side. Each shows what we do and what stays with the client. */
@Component({
  selector: 'app-ways-to-work',
  imports: [Icon],
  template: `
    @for (way of ways(); track way.title) {
      <div
        class="overflow-hidden rounded-card border border-line bg-white nav:row-span-4 nav:grid nav:grid-rows-subgrid nav:gap-0"
      >
        <div class="flex flex-col gap-2 p-5">
          <h3 class="flex items-center gap-3 text-[1.3125rem] leading-tight font-bold">
            <span
              class="grid size-11 shrink-0 place-items-center rounded-control bg-tint text-brand"
            >
              <app-icon [name]="way.icon" />
            </span>
            {{ way.title }}
          </h3>
          <p class="text-[1.125rem] leading-[1.45] text-body">{{ way.when }}</p>
        </div>
        <div class="flex flex-col gap-2.5 bg-wash-blue px-5 py-4">
          <h4 class="font-bold">We take care of</h4>
          <ul class="flex flex-wrap gap-2">
            @for (item of way.ours; track item) {
              <li class="rounded-full bg-white px-3.5 py-1 text-[1.0625rem] font-medium">
                {{ item }}
              </li>
            }
          </ul>
        </div>
        <div class="flex flex-col gap-2.5 bg-wash-yellow px-5 py-4">
          <h4 class="font-bold">You keep</h4>
          <ul class="flex flex-wrap gap-2">
            @for (item of way.yours; track item) {
              <li class="rounded-full bg-white px-3.5 py-1 text-[1.0625rem] font-medium">
                {{ item }}
              </li>
            }
          </ul>
        </div>
        <dl class="flex flex-col gap-2 p-5 text-[1.0625rem] leading-[1.45]">
          <div>
            <dt class="sr-only">Who leads</dt>
            <dd class="font-semibold">{{ way.leads }}</dd>
          </div>
          <div class="text-body">
            <dt class="inline">It ends:</dt>
            <dd class="inline">&ngsp;{{ way.ends }}</dd>
          </div>
        </dl>
      </div>
    }
  `,
  host: {
    class: 'grid gap-4 nav:grid-flow-col nav:auto-cols-fr nav:grid-rows-[repeat(4,auto)]',
  },
})
export class WaysToWork {
  readonly ways = input.required<readonly WayToWork[]>();
}
