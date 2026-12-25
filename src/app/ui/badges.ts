import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { BADGES } from '../content/team';

@Component({
  selector: 'app-badges',
  imports: [NgOptimizedImage],
  template: `
    @for (badge of badges; track badge.image) {
      <img
        class="h-auto w-(--badge,84px) object-contain"
        width="150"
        height="150"
        [ngSrc]="badge.image"
        [alt]="badge.name + ' certification badge'"
      />
    }
  `,
})
export class Badges {
  protected readonly badges = BADGES;
}
