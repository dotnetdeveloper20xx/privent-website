import { Directive, input } from '@angular/core';

/** On a phone the answer is below the list, so a tap on a choice moves to it: `[appReveals]="answer"`. */
@Directive({ selector: '[appReveals]', host: { '(click)': 'reveal()' } })
export class Reveals {
  readonly target = input.required<HTMLElement>({ alias: 'appReveals' });

  protected reveal(): void {
    if (matchMedia('(max-width: 960px)').matches) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.target().scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    }
  }
}
