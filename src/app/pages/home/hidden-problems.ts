import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { HIDDEN_PROBLEMS, REPORT } from '../../content/sample-report';
import { Icon } from '../../ui/icon';
import { Severity } from '../../ui/severity';

/** Four problems from the example report. Pick a figure to read what we would tell you about it. */
@Component({
  selector: 'app-hidden-problems',
  imports: [Icon, MatButton, RouterLink, Severity, Tab, TabList, TabPanel, Tabs],
  template: `
    <section class="section" aria-labelledby="hidden-problems-title">
      <div class="wrap">
        <div
          class="light-field flex flex-col gap-[clamp(22px,2.6vw,36px)] rounded-panel p-[clamp(20px,3.4vw,48px)]"
        >
          <div class="flex flex-col gap-3">
            <h2 id="hidden-problems-title">Would you know if this was happening on yours?</h2>
            <p class="max-w-[64ch] text-lead text-body">
              A platform can look healthy and still hide problems like these. Pick a figure to see
              what we would tell you.
            </p>
          </div>

          <div ngTabs class="grid gap-6 nav:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <ul
              ngTabList
              aria-labelledby="hidden-problems-title"
              orientation="vertical"
              selectionMode="follow"
              class="flex flex-col gap-2"
              [(selectedTab)]="selected"
            >
              @for (problem of problems; track problem.figure) {
                <li
                  ngTab
                  class="group flex flex-1 cursor-pointer items-center gap-4 rounded-card border border-line bg-white px-5 py-3 transition-colors hover:border-brand aria-selected:border-brand aria-selected:shadow-[inset_5px_0_0_var(--color-brand)]"
                  [value]="problem.figure"
                >
                  <strong
                    class="w-[2.7em] shrink-0 text-[clamp(26px,3vw,38px)] leading-none text-brand"
                    >{{ problem.figure }}</strong
                  >
                  <span class="flex-1 text-[17px] leading-snug font-semibold">{{
                    problem.label
                  }}</span>
                  <app-icon
                    class="text-brand opacity-0 transition-opacity group-aria-selected:opacity-100 max-sm:hidden"
                    name="arrow_forward"
                  />
                </li>
              }
            </ul>

            <!-- Every finding shares one grid cell, so the panel keeps its height on a computer. -->
            <div class="grid rounded-card border border-line bg-white text-body">
              @for (problem of problems; track problem.figure) {
                <div
                  ngTabPanel
                  class="flex flex-col gap-4 rounded-card p-[clamp(20px,2.6vw,34px)] outline-offset-[-4px]! [grid-area:1/1] inert:invisible max-nav:inert:hidden"
                  [value]="problem.figure"
                >
                  <app-severity class="font-semibold" [level]="problem.finding.severity" />
                  <h3 class="text-[24px] leading-snug">{{ problem.finding.title }}</h3>
                  <dl class="flex flex-col gap-3 text-[17px]">
                    <div>
                      <dt class="text-copy text-muted">Why it matters</dt>
                      <dd>{{ problem.finding.matters }}</dd>
                    </div>
                    <div>
                      <dt class="text-copy text-muted">What we would do</dt>
                      <dd class="font-medium">{{ problem.finding.action }}</dd>
                    </div>
                  </dl>
                  <p class="mt-auto border-t border-line pt-4">
                    <strong class="font-semibold">{{ problem.finding.due }}.</strong>
                    Effort: {{ problem.finding.effort }}
                  </p>
                </div>
              }
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <div class="flex flex-wrap items-center gap-3.5">
              <a matButton="filled" routerLink="/assessment">Check my platform</a>
              <a class="text-link" routerLink="/sample-report">See the full sample report</a>
            </div>
            <p class="text-body">Example findings. {{ report.client }} is a made-up company.</p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HiddenProblems {
  protected readonly report = REPORT;
  protected readonly problems = HIDDEN_PROBLEMS;
  protected readonly selected = signal<string | undefined>(HIDDEN_PROBLEMS[0].figure);
}
