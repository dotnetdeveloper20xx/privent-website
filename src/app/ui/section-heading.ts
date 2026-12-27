import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from './icon';

@Component({
  selector: 'app-section-heading',
  imports: [RouterLink, Icon],
  template: `
    <div class="flex flex-wrap items-center justify-between gap-x-[1.125rem] gap-y-1.5">
      <h2>{{ title() }}</h2>
      @if (link(); as path) {
        <a class="text-link" [routerLink]="path"
          >{{ linkText() }}<app-icon name="arrow_forward"
        /></a>
      }
    </div>
    @if (lead(); as text) {
      <p class="max-w-[62ch] text-lead text-muted">{{ text }}</p>
    }
  `,
  host: { class: 'flex flex-col gap-2.5' },
})
export class SectionHeading {
  readonly title = input.required<string>();
  readonly lead = input<string>();
  readonly link = input<string>();
  readonly linkText = input<string>();
}
