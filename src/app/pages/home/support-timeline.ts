import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { monthsLeft, PLATFORM_VERSIONS, versionAdvice } from '../../content/versions';
import { Icon } from '../../ui/icon';

/** How long each self-hosted version is looked after, from today on. Pick one to read what it means. */
@Component({
  selector: 'app-support-timeline',
  imports: [Icon, RouterLink],
  template: `
    <div
      class="flex flex-col gap-5 rounded-panel border border-white/20 bg-ink/60 p-[clamp(20px,2.4vw,32px)]"
    >
      <fieldset>
        <legend class="mb-1 text-[22px] leading-tight font-bold">
          How long is your version looked after?
        </legend>
        <p class="mb-4 text-on-navy">Self-hosted Idira (CyberArk) PAM, from today. Pick yours.</p>
        <div class="relative flex flex-col">
          @for (row of rows; track row.version) {
            <label
              class="grid min-h-9 cursor-pointer grid-cols-[52px_minmax(0,1fr)] items-center gap-3 rounded-control px-2.5 font-semibold transition-colors hover:bg-white/10 has-checked:bg-white/15 has-checked:text-sky has-focus-visible:outline-3 has-focus-visible:outline-white"
            >
              <span
                ><input
                  type="radio"
                  name="timeline-version"
                  class="sr-only"
                  [checked]="row.version === selected()"
                  (change)="selected.set(row.version)"
                />{{ row.version }}</span
              >
              <span aria-hidden="true" class="relative h-3">
                <span
                  class="absolute inset-y-0 left-0 rounded-full border border-white/45"
                  [style.width.%]="row.extended"
                ></span>
                <span
                  class="absolute inset-y-0 left-0 rounded-full bg-brand"
                  [style.width.%]="row.support"
                ></span>
                <span
                  class="absolute inset-y-0 left-0 rounded-full bg-sky"
                  [style.width.%]="row.fixes"
                ></span>
              </span>
            </label>
          }
        </div>
        <div
          aria-hidden="true"
          class="mt-2 mr-2.5 ml-[74px] flex justify-between border-t border-white/25 pt-1.5 text-[14px] text-on-navy"
        >
          <span>Today</span><span>{{ lastYear }}</span>
        </div>
      </fieldset>
      <ul class="flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-on-navy" aria-label="Colours">
        <li class="flex items-center gap-2">
          <span aria-hidden="true" class="h-3 w-6 rounded-full bg-sky"></span>Security fixes
        </li>
        <li class="flex items-center gap-2">
          <span aria-hidden="true" class="h-3 w-6 rounded-full bg-brand"></span>Support, no new
          fixes
        </li>
        <li class="flex items-center gap-2">
          <span aria-hidden="true" class="h-3 w-6 rounded-full border border-white/45"></span>Paid
          extension
        </li>
      </ul>
      <div
        aria-live="polite"
        class="flex min-h-[168px] flex-col items-start gap-2 border-t border-white/20 pt-4 sm:min-h-[132px]"
      >
        <p class="text-h3 font-bold">{{ advice().headline }}</p>
        <p class="text-on-navy">{{ advice().text }}</p>
        <a
          class="mt-auto inline-flex items-center gap-2 pt-1 font-semibold text-sky hover:underline"
          routerLink="/services/cyberark-upgrades"
          fragment="exhibit"
          >See what to do next<app-icon name="arrow_forward"
        /></a>
      </div>
    </div>
  `,
})
export class SupportTimeline {
  private readonly today = new Date();
  private readonly last = PLATFORM_VERSIONS.map(({ ends, extended }) => extended ?? ends)
    .sort()
    .at(-1)!;

  protected readonly lastYear = this.last.slice(0, 4);
  protected readonly rows = PLATFORM_VERSIONS.map(({ version, fixes, ends, extended }) => ({
    version,
    fixes: this.width(fixes),
    support: this.width(ends),
    extended: this.width(extended ?? ends),
  }));
  protected readonly selected = signal('14.4');
  protected readonly advice = computed(() => versionAdvice(this.selected(), this.today));

  /** Share of the line from today to the end of a month. */
  private width(month: string): number {
    const months = (until: string) => Math.max(0, monthsLeft(until, this.today) + 1);
    return (100 * months(month)) / Math.max(1, months(this.last));
  }
}
