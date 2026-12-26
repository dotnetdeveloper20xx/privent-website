import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, signal } from '@angular/core';
import { STAGES } from '../../content/how-we-work';
import { Icon } from '../../ui/icon';

/** The five stages of our work. Pick one to see what happens in it and what you receive. */
@Component({
  selector: 'app-stage-picker',
  imports: [Icon, Tab, TabList, TabPanel, Tabs],
  template: `
    <div ngTabs class="overflow-hidden rounded-panel border border-line bg-white">
      <ul
        ngTabList
        aria-label="Stages"
        selectionMode="follow"
        class="grid grid-cols-5"
        [(selectedTab)]="selected"
      >
        @for (stage of stages; track stage.title) {
          <li
            ngTab
            class="stage-field group relative flex cursor-pointer flex-col items-center gap-2 px-1 py-4 text-center text-white outline-offset-[-4px]! focus-visible:outline-white! md:flex-row md:gap-3.5 md:px-5 md:py-5 md:text-left"
            [value]="stage.title"
            [style.--stage]="$index / (stages.length - 1)"
          >
            <span
              class="grid size-11 shrink-0 place-items-center rounded-full border border-white/40 bg-white/10 group-aria-selected:bg-white group-aria-selected:text-brand"
            >
              <app-icon [name]="stage.icon" />
            </span>
            <span class="flex flex-col leading-tight">
              <span class="hidden text-[14px] md:block">Stage {{ $index + 1 }}</span>
              <strong class="text-[13px] sm:text-[16px] lg:text-[20px]">{{ stage.title }}</strong>
            </span>
            <span
              aria-hidden="true"
              class="absolute bottom-0 left-1/2 hidden size-4 -translate-x-1/2 translate-y-1/2 rotate-45 bg-white group-aria-selected:block"
            ></span>
          </li>
        }
      </ul>
      <!-- Every stage shares one grid cell, so the height stays the same. -->
      <div class="grid">
        @for (stage of stages; track stage.title) {
          <div
            ngTabPanel
            class="grid items-center gap-x-10 gap-y-6 p-[clamp(20px,2.8vw,40px)] outline-offset-[-4px]! [grid-area:1/1] inert:invisible nav:grid-cols-[minmax(0,1fr)_300px]"
            [value]="stage.title"
          >
            <div class="flex flex-col gap-4">
              <h3 class="text-[26px]">{{ stage.title }}</h3>
              <p class="max-w-[62ch] text-lead text-body">{{ stage.text }}</p>
              <ul class="flex flex-col gap-2">
                @for (part of stage.parts; track part) {
                  <li class="flex gap-2.5 text-[17px] leading-[1.5] text-body">
                    <app-icon class="text-brand" name="check_circle" />{{ part }}
                  </li>
                }
              </ul>
            </div>
            <p class="flex flex-col gap-1.5 self-stretch rounded-card bg-tint p-6 text-body">
              <span>You receive</span>
              <strong class="text-[21px] leading-[1.35] font-bold text-navy">{{
                stage.deliverable
              }}</strong>
            </p>
          </div>
        }
      </div>
    </div>
  `,
  host: { class: 'block' },
})
export class StagePicker {
  protected readonly stages = STAGES;
  protected readonly selected = signal<string | undefined>(STAGES[0].title);
}
