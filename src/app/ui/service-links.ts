import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServicePage } from '../content/service-pages';
import { Icon } from './icon';

/** A tile for each service. Set --fit to change the column width. */
@Component({
  selector: 'app-service-links',
  imports: [Icon, RouterLink],
  template: `
    <ul class="fit-grid gap-4">
      @for (service of services(); track service.slug) {
        <li>
          <a
            class="group flex h-full items-center gap-4 rounded-card border border-line bg-white p-5 transition-colors hover:border-brand hover:bg-tint"
            [class.p-3.5!]="compact()"
            [routerLink]="service.path"
          >
            <span
              class="grid size-11 shrink-0 place-items-center rounded-control bg-tint text-brand group-hover:bg-white"
            >
              <app-icon [name]="service.icon" />
            </span>
            <span class="flex flex-col gap-0.5">
              <strong class="text-[17px] leading-snug">{{ service.name }}</strong>
              @if (!compact()) {
                <span class="leading-snug text-muted">{{ service.brief }}</span>
              }
            </span>
          </a>
        </li>
      }
    </ul>
  `,
  host: { class: 'block' },
})
export class ServiceLinks {
  readonly services = input.required<readonly ServicePage[]>();
  /** Shows the names only. */
  readonly compact = input(false);
}
