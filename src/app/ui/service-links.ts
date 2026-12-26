import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServicePage } from '../content/service-pages';
import { Icon } from './icon';
import { Scene } from './scene';

/**
 * A picture card for each service, four in a row on a computer. On a phone the picture makes way for
 * a small icon. The cards use the short names, because the page around them says Idira (CyberArk).
 */
@Component({
  selector: 'app-service-links',
  imports: [Icon, RouterLink, Scene],
  template: `
    <ul class="grid h-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
      @for (service of services(); track service.slug) {
        <li>
          <a
            class="group flex h-full items-center overflow-hidden rounded-card border border-line bg-white transition-colors hover:border-brand sm:flex-col sm:items-stretch"
            [routerLink]="service.path"
          >
            <span
              class="grid bg-linear-to-br from-tint to-wash-blue sm:flex-1 place-items-center px-6 py-4 max-sm:hidden"
            >
              <app-scene
                class="scene-light w-full max-w-[150px] transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                [name]="service.scene"
              />
            </span>
            <span
              class="ml-4 grid size-11 shrink-0 place-items-center rounded-control bg-tint text-brand sm:hidden"
            >
              <app-icon [name]="service.icon" />
            </span>
            <span
              class="flex flex-1 items-end justify-between gap-3 p-4 sm:flex-none transition-colors group-hover:bg-tint sm:p-5"
            >
              <span class="flex flex-col gap-1 self-start">
                <strong class="text-h3">{{ service.short }}</strong>
                <span class="leading-snug text-muted">{{ service.brief }}</span>
              </span>
              <app-icon
                class="text-brand transition-transform group-hover:translate-x-1"
                name="arrow_forward"
              />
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
}
