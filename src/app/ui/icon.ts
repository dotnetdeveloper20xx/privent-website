import { Component, computed, input } from '@angular/core';
import { IconName, ICONS } from './icons';

/** Decorative icon. Always put a text label beside it. */
@Component({
  selector: 'app-icon',
  template: `
    <svg viewBox="0 -960 960 960" width="24" height="24" fill="currentColor" aria-hidden="true">
      <path [attr.d]="path()" />
    </svg>
  `,
  host: { class: 'inline-flex shrink-0' },
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly path = computed(() => ICONS[this.name()]);
}
