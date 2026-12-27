import { Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { Icon } from './icon';
import { IconName } from './icons';

const COMMITMENTS: readonly { readonly title: string; readonly icon: IconName }[] = [
  { title: 'Security first', icon: 'shield' },
  { title: 'Built for compliance', icon: 'fact_check' },
  { title: 'Committed to the end', icon: 'verified_user' },
];

/** The end of a page: what we stand for, and the way to a specialist. */
@Component({
  selector: 'app-closing-panel',
  imports: [Icon, MatButton, RouterLink],
  template: `
    <div class="wrap">
      <div
        class="light-field grid items-center gap-x-10 gap-y-6 rounded-panel p-[clamp(1.375rem,2.8vw,2.5rem)] xl:grid-cols-[minmax(0,1.25fr)_auto_auto]"
      >
        <div class="flex flex-col gap-2.5">
          <h2>{{ title() }}</h2>
          <p class="max-w-[58ch] text-[1.1875rem] leading-normal text-body">{{ text() }}</p>
        </div>
        <ul class="grid gap-3 sm:grid-cols-3">
          @for (item of commitments; track item.title) {
            <li
              class="flex items-center gap-3 rounded-card border border-line bg-white p-4 text-[1.0625rem] leading-tight font-semibold xl:w-[10rem] xl:flex-col xl:text-center"
            >
              <span
                class="grid size-12 shrink-0 place-items-center rounded-full bg-navy text-white"
              >
                <app-icon [name]="item.icon" />
              </span>
              {{ item.title }}
            </li>
          }
        </ul>
        <a matButton="filled" class="justify-self-start" routerLink="/assessment"
          >Speak to a specialist</a
        >
      </div>
    </div>
  `,
  host: { class: 'section block' },
})
export class ClosingPanel {
  readonly title = input.required<string>();
  readonly text = input.required<string>();
  protected readonly commitments = COMMITMENTS;
}
