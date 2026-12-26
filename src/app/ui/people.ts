import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TEAM } from '../content/team';

@Component({
  selector: 'app-people',
  imports: [NgOptimizedImage],
  template: `
    @for (person of people; track person.name) {
      <div class="card flex items-start gap-4 p-4!">
        <img
          class="size-[104px] shrink-0 rounded-control bg-canvas object-cover sm:size-[124px]"
          width="504"
          height="504"
          [ngSrc]="person.photo"
          [alt]="person.name"
        />
        <div class="flex min-w-0 flex-col gap-0.5">
          <h3 class="text-[20px]">{{ person.name }}</h3>
          @if (person.role) {
            <p class="leading-snug font-medium text-brand">{{ person.role }}</p>
          }
          @if (person.sample) {
            <p class="self-start rounded-full bg-tint px-3 text-[14px] leading-6 font-semibold">
              Sample profile
            </p>
          }
          @if (person.intro) {
            <p class="mt-1 text-[15px] leading-[1.5] text-muted">{{ person.intro }}</p>
          }
        </div>
      </div>
    }
  `,
  host: { class: 'fit-grid gap-5' },
})
export class People {
  protected readonly people = TEAM;
}
