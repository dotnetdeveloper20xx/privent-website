import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { TEAM } from '../content/team';
import { Copy } from './copy';

@Component({
  selector: 'app-people',
  imports: [NgOptimizedImage, Copy],
  template: `
    @for (person of team; track person.name) {
      <div class="card flex flex-col gap-3.5 p-3.5!">
        <img
          class="aspect-square w-full rounded-control bg-canvas object-cover"
          width="600"
          height="600"
          [ngSrc]="person.photo"
          [alt]="person.name"
        />
        <div class="flex flex-col gap-1">
          <h3>{{ person.name }}</h3>
          <p class="text-muted">{{ person.role }}</p>
        </div>
        @if (detailed()) {
          @for (line of person.bio; track line) {
            <p class="text-muted"><app-copy [value]="line" /></p>
          }
        }
      </div>
    }
  `,
  host: { class: 'fit-grid gap-5' },
})
export class People {
  readonly detailed = input(false);
  protected readonly team = TEAM;
}
