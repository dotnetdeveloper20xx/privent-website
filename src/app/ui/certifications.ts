import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { CERTIFICATIONS } from '../content/team';
import { Icon } from './icon';

/** Every badge with its name and what it covers. */
@Component({
  selector: 'app-certifications',
  imports: [Icon, NgOptimizedImage],
  template: `
    <div class="panel light-field flex flex-col gap-6 p-[clamp(20px,2.8vw,36px)]!">
      <div class="flex flex-col gap-3">
        <h2>Certified across the whole platform</h2>
        <p class="max-w-[62ch] text-lead text-body">
          Seven credentials between us: CyberArk Guardian, five as Certified Delivery Engineer (CDE)
          and one from Palo Alto Networks. Delivery Engineers are tested on building it, not only on
          knowing it.
        </p>
      </div>
      <ul class="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        @for (item of certifications; track item.name) {
          <li
            class="flex flex-col items-center gap-2 rounded-card border border-line bg-white p-4 text-center"
          >
            @if (item.image; as image) {
              <img
                class="size-[84px] object-contain"
                width="104"
                height="104"
                alt=""
                [ngSrc]="image"
              />
            } @else {
              <span class="grid size-[84px] place-items-center rounded-full bg-tint text-brand">
                <app-icon class="scale-150" name="verified_user" />
              </span>
            }
            <h3 class="text-[17px]">{{ item.name }}</h3>
            <p class="text-[15px] leading-snug text-muted">{{ item.covers }}</p>
          </li>
        }
      </ul>
    </div>
  `,
})
export class Certifications {
  protected readonly certifications = CERTIFICATIONS;
}
