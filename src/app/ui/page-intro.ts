import { Component, input } from '@angular/core';
import { Scene, SceneName } from './scene';

/** Navy opening of a page: its heading, one or two sentences and a line drawing. */
@Component({
  selector: 'app-page-intro',
  imports: [Scene],
  template: `
    <div class="wrap flex items-center justify-between gap-12 py-[clamp(36px,4.6vw,64px)]">
      <div class="flex flex-col items-start gap-[18px]">
        <h1 class="max-w-[22ch] text-[clamp(31px,3.7vw,50px)]">{{ title() }}</h1>
        <p class="max-w-[60ch] text-lead text-on-navy">{{ lead() }}</p>
        <ng-content />
      </div>
      @if (scene(); as name) {
        <app-scene class="hidden w-[clamp(220px,25vw,330px)] shrink-0 md:block" [name]="name" />
      }
    </div>
  `,
  host: { class: 'navy-field mb-[clamp(10px,2vw,28px)] block text-white' },
})
export class PageIntro {
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
  readonly scene = input<SceneName>();
}
