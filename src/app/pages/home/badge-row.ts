import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { CERTIFICATIONS } from '../../content/team';

/** The badges the team has earned, beside the tabs of the home page: as pictures and not as words, so that nobody takes them for a menu. */
@Component({
  selector: 'app-badge-row',
  imports: [NgOptimizedImage],
  template: `
    <ul
      aria-label="Certifications from CyberArk and Palo Alto Networks"
      class="flex flex-wrap items-center gap-x-[clamp(0.5rem,1.2vw,1.5rem)] xl:flex-nowrap gap-y-3"
    >
      @for (item of badges; track item.name) {
        <li>
          <img
            class="size-16 xl:size-[clamp(3.25rem,calc(7.5vw-2.75rem),5.5rem)] object-contain"
            width="180"
            height="180"
            [ngSrc]="item.image"
            [alt]="item.name"
          />
        </li>
      }
    </ul>
  `,
  host: { class: 'block' },
})
export class BadgeRow {
  /** Only those that have a picture. */
  protected readonly badges = CERTIFICATIONS.flatMap(({ name, image }) =>
    image ? [{ name, image }] : [],
  );
}
