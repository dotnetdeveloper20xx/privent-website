import { Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

/** Full-width call to action. Used without inputs, it invites the visitor to a free assessment. */
@Component({
  selector: 'app-band',
  imports: [MatButton, RouterLink],
  template: `
    <section class="section">
      <div class="wrap">
        <div
          class="panel flex flex-wrap items-center justify-between gap-7"
          [class]="tone() === 'navy' ? 'bg-navy' : 'bg-brand'"
        >
          <div class="flex min-w-0 flex-[1_1_440px] flex-col gap-3">
            <h2>{{ title() }}</h2>
            <p class="max-w-[54ch] text-lg">{{ text() }}</p>
          </div>
          <a matButton="filled" class="on-dark" [routerLink]="link()">{{ linkText() }}</a>
        </div>
      </div>
    </section>
  `,
})
export class Band {
  readonly title = input('Not sure what state your platform is in?');
  readonly text = input(
    'Start with a free assessment. You will speak to a specialist, not a salesperson.',
  );
  readonly link = input('/assessment');
  readonly linkText = input('Book a free assessment');
  readonly tone = input<'brand' | 'navy'>('brand');
}
