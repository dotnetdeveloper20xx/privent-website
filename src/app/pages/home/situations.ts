import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, linkedSignal, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { SITUATIONS } from '../../content/home';
import { Icon } from '../../ui/icon';
import { SituationPicture } from './situation-picture';

/** Everyday situations with a short moving picture: first how it goes wrong, then the fix. */
@Component({
  selector: 'app-situations',
  imports: [Icon, MatButton, RouterLink, SituationPicture, Tab, TabList, TabPanel, Tabs],
  template: `
    <section class="section" aria-labelledby="situations-title">
      <div class="wrap">
        <div
          class="light-field flex flex-col gap-[clamp(1.375rem,2.4vw,2.25rem)] rounded-panel p-[clamp(1.25rem,3vw,3rem)]"
        >
          <h2 id="situations-title">Would you know if this was happening on yours?</h2>

          <div ngTabs class="grid gap-5 nav:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
            <ul
              ngTabList
              aria-labelledby="situations-title"
              orientation="vertical"
              selectionMode="follow"
              class="flex flex-col gap-3"
              [(selectedTab)]="selected"
            >
              @for (situation of situations; track situation.slug) {
                <li
                  ngTab
                  class="group flex flex-1 cursor-pointer items-center justify-between gap-5 rounded-card border-2 border-line bg-white px-[clamp(1.125rem,2vw,1.875rem)] py-4 transition-colors hover:border-brand aria-selected:border-brand aria-selected:bg-tint"
                  [value]="situation.slug"
                >
                  <strong class="text-[clamp(1.1875rem,1.7vw,1.5rem)] leading-[1.25]">{{
                    situation.title
                  }}</strong>
                  <app-icon
                    class="text-brand opacity-0 transition-opacity group-aria-selected:opacity-100 max-sm:hidden"
                    name="arrow_forward"
                  />
                </li>
              }
            </ul>

            <!-- The panels share one grid cell, so the box keeps its height on a computer. -->
            <div class="grid rounded-card border border-line bg-white">
              @for (situation of situations; track situation.slug) {
                <div
                  ngTabPanel
                  class="flex flex-col gap-4 rounded-card p-[clamp(1rem,1.8vw,1.75rem)] outline-offset-[-4px]! [grid-area:1/1] inert:invisible max-nav:inert:hidden"
                  [value]="situation.slug"
                >
                  @if (selected() === situation.slug) {
                    <app-situation-picture
                      class="grow"
                      [name]="situation.slug"
                      [fixed]="fixed()"
                      [class]="fixed() ? 'bg-ok-panel' : 'bg-wash-peach'"
                    />
                  }
                  <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                    <p
                      aria-live="polite"
                      class="min-h-[2.6em] flex-[1_1_18rem] text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-[1.3] font-semibold"
                    >
                      {{ fixed() ? situation.fixed : situation.wrong }}
                    </p>
                    <button matButton="filled" type="button" (click)="fixed.set(!fixed())">
                      {{ fixed() ? 'Show the problem' : 'Show the fix' }}
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3.5">
            <a class="text-link" routerLink="/assessment"
              >Ask us to check mine<app-icon name="arrow_forward"
            /></a>
            <a class="text-link" routerLink="/cyberark-health-check-checklist">Check it myself</a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Situations {
  protected readonly situations = SITUATIONS;
  protected readonly selected = signal<string | undefined>(SITUATIONS[0].slug);
  /** Whether the fix is shown. Another situation starts with its problem again. */
  protected readonly fixed = linkedSignal({ source: this.selected, computation: () => false });
}
