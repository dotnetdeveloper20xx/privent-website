import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { TEAM } from '../content/team';
import { Icon } from './icon';

/** The team as cards. A card turns over to show the introduction of the person. */
@Component({
  selector: 'app-people',
  imports: [Icon, NgOptimizedImage],
  template: `
    @for (person of people; track person.name) {
      @let turned = person.name === open();
      <div class="group relative perspective-[87.5rem]">
        <!-- Both sides share one grid cell, so the card keeps its size when it turns. -->
        <div
          class="grid h-full transition-transform duration-500 transform-3d"
          [class.rotate-y-180]="turned"
        >
          <div
            class="card flex flex-col gap-3.5 p-3.5! backface-hidden [grid-area:1/1] group-hover:border-brand"
            [attr.aria-hidden]="turned || null"
          >
            <div class="relative flex grow">
              <!-- The photo fills what the longer side of the card leaves free. -->
              <img
                class="aspect-square h-full w-full rounded-control bg-canvas object-cover"
                width="504"
                height="504"
                [ngSrc]="person.photo"
                [alt]="person.name"
                [priority]="$first"
              />
              <span
                class="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-white text-brand transition-colors group-hover:bg-brand group-hover:text-white"
              >
                <app-icon name="autorenew" />
              </span>
              @if (person.sample) {
                <span
                  class="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[0.875rem] font-semibold text-brand"
                  >Sample profile</span
                >
              }
            </div>
            <div class="flex flex-col gap-0.5 px-1.5 pb-1.5">
              <h3 class="text-[1.3125rem]">{{ person.name }}</h3>
              <p class="leading-snug font-medium text-brand">{{ person.role }}</p>
            </div>
          </div>

          <div
            class="light-field flex rotate-y-180 flex-col gap-2 rounded-card p-[clamp(1.25rem,2vw,1.75rem)] backface-hidden [grid-area:1/1]"
            [attr.aria-hidden]="!turned || null"
          >
            <p class="text-[1.3125rem] leading-[1.35] font-bold">{{ person.name }}</p>
            <p class="leading-snug font-medium text-brand">{{ person.role }}</p>
            <p class="mt-2 text-[1.0625rem] leading-[1.6] text-body">{{ person.intro }}</p>
            @if (person.qualifications; as qualifications) {
              <ul class="flex flex-col gap-1.5 pb-2">
                @for (item of qualifications; track item) {
                  <li class="flex gap-2 leading-[1.4] font-medium text-navy">
                    <app-icon class="text-ok" name="check_circle" />{{ item }}
                  </li>
                }
              </ul>
            }
            <p aria-hidden="true" class="mt-auto flex items-center gap-2 font-semibold text-brand">
              <app-icon name="autorenew" />Turn back
            </p>
          </div>
        </div>
        <button
          type="button"
          class="absolute inset-0 cursor-pointer rounded-card"
          [attr.aria-expanded]="turned"
          [attr.aria-label]="'About ' + person.name"
          (click)="open.set(turned ? undefined : person.name)"
        ></button>
      </div>
    }
  `,
  host: { class: 'grid gap-5 sm:grid-cols-2 nav:grid-cols-3 min-[125rem]:grid-cols-6' },
})
export class People {
  protected readonly people = TEAM;
  /** Name of the person whose card is turned over. */
  protected readonly open = signal<string | undefined>(undefined);
}
