import { Component, input } from '@angular/core';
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
        <div class="flex justify-between gap-4 border-t border-line py-[11px] text-body">
          <dt>{{ row.label }}</dt>
          <dd class="font-bold text-navy">{{ row.value }}</dd>
        </div>
      }
    </dl>
  `,
  host: { class: 'card flex flex-col gap-3.5 p-[22px]! text-navy' },
})
export class MetricCard {
  readonly metric = input.required<Metric>();
}
