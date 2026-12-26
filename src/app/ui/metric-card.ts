import { Component, computed, input } from '@angular/core';
import { Metric } from '../content/client-check';

/** A headline number with the figures behind it, as shown in the Client Check app. */
@Component({
  selector: 'app-metric-card',
  template: `
    <h3>{{ metric().title }}</h3>
    <p class="flex items-center gap-3.5 leading-[1.45] text-body">
      <strong class="text-[44px] leading-[1.1] tracking-[-0.02em] text-navy">{{
        metric().value
      }}</strong>
      <span>{{ metric().text }}</span>
    </p>
    @if (metric().percent; as percent) {
      <span aria-hidden="true" class="block h-3.5 overflow-hidden rounded-full bg-line">
        <span class="block h-full bg-brand" [style.width.%]="percent"></span>
      </span>
    }
    <dl>
      @for (row of metric().details; track row.label) {
        <div
          class="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 border-t border-line py-2.5 text-body"
        >
          <dt class="leading-snug">{{ row.label }}</dt>
          <dd class="font-bold text-navy">{{ row.value }}</dd>
          <dd aria-hidden="true" class="col-span-2 h-1.5 overflow-hidden rounded-full bg-canvas">
            <span
              class="block h-full rounded-full bg-lilac"
              [style.width.%]="(100 * +row.value) / most()"
            ></span>
          </dd>
        </div>
      }
    </dl>
  `,
  host: { class: 'card flex flex-col gap-3.5 p-[22px]! text-navy' },
})
export class MetricCard {
  readonly metric = input.required<Metric>();
  /** The largest figure. Its bar takes the whole width. */
  protected readonly most = computed(() =>
    Math.max(...this.metric().details.map(({ value }) => Number(value))),
  );
}
