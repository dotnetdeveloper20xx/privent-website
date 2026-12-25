import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { CERTIFICATIONS } from '../content/team';

/** Every badge with its name and what it covers. */
@Component({
  selector: 'app-certifications',
  imports: [NgOptimizedImage],
  template: `
    <div class="panel navy-field flex flex-col gap-8 p-[clamp(22px,3.6vw,48px)]!">
      <div class="flex flex-col gap-3">
        <h2>Certified across the whole platform</h2>
        <p class="max-w-[62ch] text-lead text-on-navy">
          Six CyberArk credentials between us, from Guardian to Certified Delivery Engineer (CDE).
          Delivery Engineers are tested on building it, not only on knowing it.
        </p>
      </div>
      <ul class="fit-grid gap-4 [--fit:310px]">
        @for (item of certifications; track item.name) {
          <li class="flex items-center gap-5 rounded-card bg-white p-5 text-navy">
            <img
              class="size-[104px] shrink-0 object-contain"
              width="104"
              height="104"
              alt=""
              [ngSrc]="item.image"
            />
            <div class="flex flex-col gap-1">
              <h3>{{ item.name }}</h3>
              <p class="leading-normal text-muted">{{ item.covers }}</p>
            </div>
          </li>
        }
      </ul>
    </div>
  `,
})
export class Certifications {
  protected readonly certifications = CERTIFICATIONS;
}
