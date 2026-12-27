import { Component } from '@angular/core';
import { CHECKLIST, FIX_ORDER } from '../../content/checklist';
import { SITE } from '../../core/site';

/** Every check on paper. Only seen in print, and in the PDF that scripts/downloads.mjs makes. */
@Component({
  selector: 'app-blank-checklist',
  template: `
    <div class="flex items-end justify-between border-b-2 border-navy pb-2">
      <p class="text-[1.3125rem] leading-tight font-bold">Idira (CyberArk) health check</p>
      <p class="text-[0.8125rem]">
        <strong>{{ site.name }}</strong> · privent.co.uk
      </p>
    </div>
    <div class="columns-2 gap-6 pt-2">
      @for (area of areas; track area.title) {
        <section class="mb-3.5 rounded-lg border border-line">
          <h2
            class="break-after-avoid rounded-t-lg bg-tint px-2.5 py-1.5 text-[0.9375rem] leading-snug"
          >
            {{ area.title }}
          </h2>
          <ul class="px-2.5 py-0.5">
            @for (check of area.checks; track check.title) {
              <li
                class="flex break-inside-avoid gap-2 border-t border-line py-[0.4375rem] first:border-t-0"
              >
                <span
                  class="mt-px size-3.5 shrink-0 rounded-[3px] border-[1.5px] border-brand"
                ></span>
                <div>
                  <p class="text-[0.8125rem] leading-[1.35] font-semibold">
                    {{ check.title }}
                    @if (check.on) {
                      <span
                        class="ml-1 inline-block rounded-full bg-tint px-1.5 text-[0.625rem] leading-[0.9375rem] font-medium text-brand"
                        >{{ check.on === 'cloud' ? 'Cloud' : 'Self-hosted' }}</span
                      >
                    }
                  </p>
                  <p class="text-[0.75rem] leading-[1.45] text-muted">{{ check.text }}</p>
                </div>
              </li>
            }
          </ul>
        </section>
      }
      <section class="break-inside-avoid rounded-lg bg-tint p-3">
        <h2 class="text-[0.9375rem] leading-snug">Found several? Fix them in this order</h2>
        <ol class="mt-1.5 list-decimal pl-4 text-[0.75rem] leading-[1.6]">
          @for (item of order; track item) {
            <li>{{ item }}</li>
          }
        </ol>
        <p class="mt-2 text-[0.75rem]">Want a second pair of eyes? {{ site.email }}</p>
      </section>
    </div>
  `,
  host: { class: 'hidden print:block' },
})
export class BlankChecklist {
  protected readonly site = SITE;
  protected readonly areas = CHECKLIST;
  protected readonly order = FIX_ORDER;
}
