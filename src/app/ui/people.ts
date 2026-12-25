import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TEAM } from '../content/team';

@Component({
  selector: 'app-people',
  imports: [NgOptimizedImage],
  template: `
    @for (person of people; track person.name) {
      <div class="card flex flex-col gap-4 p-3.5!">
        <div class="relative">
          <img
            class="aspect-square w-full rounded-control bg-canvas object-cover"
            width="600"
            height="600"
            [ngSrc]="person.photo"
            [alt]="person.name"
          />
          @if (person.sample) {
            <span
              class="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[14px] font-semibold text-brand"
              >Sample profile</span
            >
          }
        </div>
        <div class="flex flex-col gap-1 px-1.5 pb-1.5">
          <h3 class="text-[21px]">{{ person.name }}</h3>
          <p class="font-medium text-brand">{{ person.role }}</p>
          <p class="mt-2 text-muted">{{ person.intro }}</p>
        </div>
      </div>
    }
  `,
  host: { class: 'fit-grid gap-5' },
})
export class People {
  protected readonly people = TEAM;
}
