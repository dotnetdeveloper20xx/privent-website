import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { CERTIFICATIONS } from '../content/team';
import { Icon } from './icon';

/** Every badge, large, with its name. */
@Component({
  selector: 'app-certifications',
  imports: [Icon, NgOptimizedImage],
  template: `
    <div class="card flex flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[clamp(1.5rem,3.4vw,3.5rem)]!">
      <h2 class="text-center">Certified across the whole platform</h2>
      <ul
        class="flex flex-wrap items-start justify-center gap-x-[clamp(1.25rem,2vw,3rem)] gap-y-9 xl:grid xl:grid-cols-7"
      >
        @for (item of certifications; track item.name) {
          <li class="flex w-[7.5rem] flex-col items-center gap-4 text-center sm:w-[9rem] xl:w-auto">
            @if (item.image; as image) {
              <img
                class="size-[clamp(6.5rem,8.6vw,9rem)] object-contain"
                width="180"
                height="180"
                alt=""
                [ngSrc]="image"
              />
            } @else {
              <span
                class="grid size-[clamp(6.5rem,8.6vw,9rem)] place-items-center rounded-full bg-tint text-brand"
              >
                <app-icon class="scale-[2.2]" name="verified_user" />
              </span>
            }
            <h3 class="text-[1.1875rem] leading-tight">{{ item.short }}</h3>
          </li>
        }
      </ul>
    </div>
  `,
})
export class Certifications {
  protected readonly certifications = CERTIFICATIONS;
}
