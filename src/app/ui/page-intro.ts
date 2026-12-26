import { Component, input } from '@angular/core';
import { Scene, SceneName } from './scene';

/** Navy opening of a page: its heading, one or two sentences and a line drawing. */
@Component({
  selector: 'app-page-intro',
  imports: [Scene],
  template: `
    <div class="wrap flex items-center justify-between gap-12 py-[clamp(26px,3vw,42px)]">
      <div class="flex flex-col items-start gap-3.5">
        <h1 class="max-w-[28ch] text-[clamp(29px,3.3vw,44px)]">{{ title() }}</h1>
        <p class="max-w-[60ch] text-lead text-on-navy">{{ lead() }}</p>
        <ng-content />
      </div>
      @if (scene(); as name) {
        <app-scene class="hidden w-[clamp(180px,19vw,250px)] shrink-0 md:block" [name]="name" />
      }
    </div>
  `,
  host: { class: 'navy-field block text-white' },
})
export class PageIntro {
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
  readonly scene = input<SceneName>();
}
