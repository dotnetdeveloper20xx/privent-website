import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, signal } from '@angular/core';
import { STAGES } from '../../content/how-we-work';
import { Icon } from '../../ui/icon';
import { StageExample } from './stage-example';

/** The five stages of our work. Pick one to see what happens in it and what you receive. */
@Component({
  selector: 'app-stage-picker',
  imports: [Icon, StageExample, Tab, TabList, TabPanel, Tabs],
  template: `
    <div
      ngTabs
      class="flex h-full flex-col overflow-hidden rounded-panel border border-line bg-white"
    >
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
      <!-- Every stage shares one grid cell, so the height stays the same on a computer. -->
      <div class="grid grow">
        @for (stage of stages; track stage.title) {
          <div
            ngTabPanel
            class="grid gap-x-10 gap-y-6 p-[clamp(18px,2.4vw,34px)] outline-offset-[-4px]! [grid-area:1/1] max-nav:inert:hidden nav:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] nav:inert:invisible"
            [value]="stage.title"
          >
            <div class="flex flex-col gap-4">
              <h3 class="text-[26px]">{{ stage.title }}</h3>
              <p class="max-w-[62ch] text-lead text-body">{{ stage.text }}</p>
              <div class="flex flex-col gap-2">
                <h4 class="font-bold">What we pay attention to</h4>
                <ul class="flex flex-col gap-2">
                  @for (item of stage.attention; track item) {
                    <li class="flex gap-2.5 text-[17px] leading-[1.5] text-body">
                      <app-icon class="text-brand" name="check_circle" />{{ item }}
                    </li>
                  }
                </ul>
              </div>
              <dl class="mt-auto grid gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-2">
                <div>
                  <dt class="font-bold">What we need from you</dt>
                  <dd class="text-muted">{{ stage.need }}</dd>
                </div>
                <div>
                  <dt class="font-bold">It is finished when</dt>
                  <dd class="text-muted">{{ stage.done }}</dd>
                </div>
              </dl>
            </div>
            <app-stage-example [title]="stage.deliverable" [example]="stage.example" />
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
