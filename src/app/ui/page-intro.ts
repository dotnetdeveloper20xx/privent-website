import { Component, input } from '@angular/core';
import { Scene, SceneName } from './scene';

/** Slim, light opening of a page: its heading, one or two sentences and a line drawing. */
@Component({
  selector: 'app-page-intro',
  imports: [Scene],
  template: `
    <div class="wrap flex items-center justify-between gap-12 py-[clamp(1.25rem,2vw,1.75rem)]">
      <div class="flex flex-col items-start gap-2.5">
        <h1 class="max-w-[28ch] text-[clamp(1.75rem,2.9vw,2.5rem)]">{{ title() }}</h1>
        <p class="max-w-[60ch] text-lead text-body">{{ lead() }}</p>
        <ng-content />
      </div>
      @if (scene(); as name) {
        <app-scene
          class="scene-light hidden w-[clamp(8.125rem,13vw,10.625rem)] shrink-0 md:block"
          [name]="name"
        />
      }
    </div>
  `,
  host: { class: 'block border-b border-line bg-linear-to-r from-white to-tint' },
})
export class PageIntro {
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
  readonly scene = input<SceneName>();
}
