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
