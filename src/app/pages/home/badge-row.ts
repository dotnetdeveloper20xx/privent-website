import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { CERTIFICATIONS } from '../../content/team';

/** The badges the team has earned, as pictures and not as words, so that nobody takes them for a menu. */
@Component({
  selector: 'app-badge-row',
  imports: [NgOptimizedImage],
  template: `
    <div
      class="wrap flex flex-wrap items-center justify-between gap-x-12 gap-y-4 py-[clamp(1rem,1.8vw,1.5rem)]"
    >
      <h2 class="text-[clamp(1.1875rem,1.7vw,1.5rem)] leading-snug tracking-normal">
        Certified by CyberArk and Palo Alto Networks
      </h2>
      <ul
        class="grid grid-cols-3 items-center sm:flex sm:flex-wrap gap-x-[clamp(1rem,2.6vw,2.75rem)] gap-y-3"
      >
        @for (item of badges; track item.name) {
          <li>
            <img
              class="size-[clamp(4rem,5.6vw,5.75rem)] object-contain"
              width="180"
              height="180"
              [ngSrc]="item.image"
              [alt]="item.name"
            />
          </li>
        }
      </ul>
    </div>
  `,
  host: { class: 'block border-b border-line bg-white' },
})
export class BadgeRow {
  /** Only those that have a picture. */
  protected readonly badges = CERTIFICATIONS.flatMap(({ name, image }) =>
    image ? [{ name, image }] : [],
  );
}
