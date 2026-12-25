import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-intro',
  template: `
    <div class="wrap flex flex-col items-start gap-[18px]">
      <h1 class="max-w-[22ch]">{{ title() }}</h1>
      <p class="max-w-[62ch] text-lead text-muted">{{ lead() }}</p>
      <ng-content />
    </div>
  `,
  host: { class: 'block pt-[clamp(36px,5vw,64px)] pb-[clamp(16px,2vw,28px)]' },
})
export class PageIntro {
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
}
