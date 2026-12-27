import { Component, input } from '@angular/core';
import { StageExample as Example } from '../../content/how-we-work';
import { Icon } from '../../ui/icon';
import { Severity } from '../../ui/severity';

/** A sheet of paper with an example of what the client receives at the end of a stage. */
@Component({
  selector: 'app-stage-example',
  imports: [Icon, Severity],
  template: `
    <div class="flex items-start justify-between gap-4">
      <h4 class="flex min-w-0 flex-col">
        <span class="text-muted">{{ eyebrow() }}</span>
        <span class="text-[1.3125rem] leading-[1.3] font-bold">{{ title() }}</span>
      </h4>
      <span class="rounded-full bg-white px-3 text-[0.875rem] leading-7 font-semibold text-brand"
        >Example</span
      >
    </div>
    <div
      class="flex flex-1 flex-col justify-center rounded-control border border-line bg-white px-5 py-3 text-body shadow-[0_14px_30px_rgb(24_35_93/0.1)]"
    >
      @let sheet = example();
      @switch (sheet.kind) {
        @case ('findings') {
          <ul>
            @for (row of sheet.rows; track row.text) {
              <li class="flex flex-col gap-0.5 border-t border-line py-3 first:border-t-0">
                <app-severity class="text-[0.9375rem] font-semibold" [level]="row.severity" />
                <strong class="text-[1.0625rem] leading-snug text-navy">{{ row.text }}</strong>
                <span class="text-muted">{{ row.next }}</span>
              </li>
            }
          </ul>
        }
        @case ('decisions') {
          <dl>
            @for (row of sheet.rows; track row.question) {
              <div class="flex flex-col gap-1 border-t border-line py-3 first:border-t-0">
                <dt class="text-muted">{{ row.question }}</dt>
                <dd
                  class="rounded-control bg-wash-yellow px-3.5 py-2 text-[1.0625rem] leading-snug font-semibold text-navy"
                >
                  {{ row.decision }}
                </dd>
              </div>
            }
          </dl>
        }
        @case ('tests') {
          <ul>
            @for (row of sheet.rows; track row.test) {
              <li
                class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-line py-3.5 first:border-t-0"
              >
                <span class="text-[1.0625rem] leading-snug font-medium text-navy">{{
                  row.test
                }}</span>
                <span
                  class="inline-flex items-center gap-1.5 rounded-full px-3 text-[0.9375rem] leading-8 font-semibold"
                  [class]="row.passed ? 'bg-ok-soft text-ok' : 'bg-wash-peach text-critical'"
                  ><app-icon [name]="row.passed ? 'check_circle' : 'autorenew'" />{{
                    row.result
                  }}</span
                >
              </li>
            }
          </ul>
        }
        @case ('steps') {
          <p class="pt-1 pb-3 text-[1.0625rem] font-bold text-navy">{{ sheet.title }}</p>
          <ol class="flex flex-col">
            @for (step of sheet.steps; track step) {
              <li class="relative flex gap-3.5 pb-4 leading-[1.45] last:pb-1">
                @if (!$last) {
                  <span
                    aria-hidden="true"
                    class="absolute top-8 bottom-0 left-[0.9375rem] w-px bg-lilac"
                  ></span>
                }
                <span
                  aria-hidden="true"
                  class="grid size-8 shrink-0 place-items-center rounded-full bg-tint font-bold text-brand"
                  >{{ $index + 1 }}</span
                >
                <span class="pt-1">{{ step }}</span>
              </li>
            }
          </ol>
        }
        @case ('figures') {
          <dl>
            @for (row of sheet.rows; track row.label) {
              <div
                class="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1.5 border-t border-line py-3 first:border-t-0"
              >
                <dt>{{ row.label }}</dt>
                <dd class="text-[1.3125rem] font-bold text-navy">{{ row.value }}</dd>
                <dd aria-hidden="true" class="col-span-2 h-2 overflow-hidden rounded-full bg-line">
                  <span class="block h-full bg-brand" [style.width.%]="row.percent"></span>
                </dd>
              </div>
            }
          </dl>
        }
      }
    </div>
  `,
  host: { class: 'light-field flex flex-col gap-4 rounded-card p-[clamp(1rem,1.8vw,1.5rem)]' },
})
export class StageExample {
  /** Small line above the title. */
  readonly eyebrow = input('You receive');
  /** What the client receives, or what the example shows. */
  readonly title = input.required<string>();
  readonly example = input.required<Example>();
}
