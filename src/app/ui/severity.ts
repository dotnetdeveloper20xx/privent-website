import { Component, computed, input } from '@angular/core';
import { Severity as Level } from '../content/how-we-work';

const COLOURS: Readonly<Record<Level, string>> = {
  critical: 'text-critical',
  high: 'text-high',
  medium: 'text-brand',
  low: 'text-muted',
};

/** Coloured square with the matching word, so meaning never depends on colour alone. */
@Component({
  selector: 'app-severity',
  template: `
    <span aria-hidden="true" class="size-3.5 rounded bg-current"></span>
    <span class="capitalize">{{ level() }}</span>
  `,
  host: { class: 'inline-flex items-center gap-2.5', '[class]': 'colour()' },
})
export class Severity {
  readonly level = input.required<Level>();
  protected readonly colour = computed(() => COLOURS[this.level()]);
}

const LEVELS: readonly Level[] = ['low', 'medium', 'high', 'critical'];

/** Four segments that fill up as a request becomes more urgent. Decorative: show the word beside it. */
@Component({
  selector: 'app-severity-bar',
  template: `
    @for (step of steps; track step) {
      <span
        class="h-2 flex-1 rounded-full"
        [class]="$index <= rank() ? 'bg-current' : 'bg-line'"
      ></span>
    }
  `,
  host: { 'aria-hidden': 'true', class: 'flex max-w-[11.25rem] gap-1.5', '[class]': 'colour()' },
})
export class SeverityBar {
  readonly level = input.required<Level>();
  protected readonly steps = LEVELS;
  protected readonly rank = computed(() => LEVELS.indexOf(this.level()));
  protected readonly colour = computed(() => COLOURS[this.level()]);
}
