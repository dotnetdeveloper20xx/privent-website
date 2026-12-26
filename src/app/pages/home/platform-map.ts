import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { MAP, MapPart, Situation } from '../../content/situations';
import { Icon } from '../../ui/icon';

/**
 * People on the left, the platform in the middle, systems on the right. The parts that matter in a
 * situation light up. The same words are in the text of the page, so screen readers skip the map.
 */
@Component({
  selector: 'app-platform-map',
  imports: [Icon, NgTemplateOutlet],
  template: `
    <ng-template #node let-item>
      @let words = mark(item.part);
      <span class="map-dot" [class.lit]="words">
        <app-icon class="scale-[0.8]" [name]="item.icon" />
      </span>
      <span class="flex min-w-0 flex-col leading-[1.3]">
        <span [class]="words ? 'font-semibold text-navy' : 'text-muted'">{{ item.label }}</span>
        <span class="map-words">{{ words }}</span>
      </span>
    </ng-template>

    <ul class="map-side sm:max-xl:grid-cols-3">
      @for (item of map.people; track item.part) {
        <li class="flex items-center gap-2.5">
          <ng-container [ngTemplateOutlet]="node" [ngTemplateOutletContext]="{ $implicit: item }" />
          <span class="wire" [class.lit]="mark(item.part)"></span>
        </li>
      }
    </ul>

    <div
      class="flex min-w-0 flex-col rounded-panel border border-lilac bg-white/80 px-4 pt-3 pb-1.5 shadow-[0_18px_44px_rgb(24_35_93/0.07)]"
    >
      <p class="pb-1 text-center text-[14.5px] text-muted">Your Idira (CyberArk) platform</p>
      <ul class="grid grid-cols-2 sm:grid-cols-[1fr_1.1fr_1fr]">
        @for (item of map.platform; track item.part) {
          @let words = mark(item.part);
          @if (item.part === 'vault') {
            <li
              class="flex flex-col items-center justify-center gap-2 px-2 pb-3 text-center leading-[1.3] max-sm:order-first max-sm:col-span-2 sm:col-start-2 sm:row-span-2 sm:row-start-1"
            >
              <svg
                viewBox="0 0 120 120"
                class="dial size-[clamp(96px,8vw,132px)]"
                [class.lit]="words"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <circle class="face" cx="60" cy="60" r="56" />
                <circle cx="60" cy="60" r="47" stroke-width="7" stroke-dasharray="1 11.3" />
                <!-- A quarter turn for each choice. -->
                <g class="wheel" [style.rotate.deg]="turn()">
                  <circle cx="60" cy="60" r="30" />
                  <path d="M60 42V22M60 78v20M42 60H22M78 60h20" />
                  <circle cx="60" cy="60" r="17" />
                </g>
                <circle class="lock" cx="60" cy="57" r="4.5" />
                <path d="M60 60v8" stroke-width="4" />
              </svg>
              <span class="flex flex-col">
                <span [class]="words ? 'font-semibold text-navy' : 'text-muted'">{{
                  item.label
                }}</span>
                <span class="map-words sm:min-h-[2.6em]">{{ words }}</span>
              </span>
            </li>
          } @else {
            <li
              class="flex sm:min-h-[117px] flex-col items-center gap-1.5 px-1.5 py-2 text-center leading-[1.3]"
              [class]="
                item.part === 'trail'
                  ? 'max-sm:col-span-2 sm:col-span-3 sm:min-h-[60px]! sm:flex-row! sm:justify-center sm:gap-3! sm:border-t sm:border-line sm:text-left!'
                  : ''
              "
            >
              <span class="map-dot" [class.lit]="words">
                <app-icon class="scale-[0.8]" [name]="item.icon" />
              </span>
              <span class="flex flex-col">
                <span [class]="words ? 'font-semibold text-navy' : 'text-muted'">{{
                  item.label
                }}</span>
                <span class="map-words">{{ words }}</span>
              </span>
            </li>
          }
        }
      </ul>
    </div>

    <ul class="map-side sm:max-xl:grid-cols-4">
      @for (item of map.systems; track item.part) {
        <li class="flex items-center gap-2.5">
          <span class="wire max-w-10" [class.lit]="mark(item.part)"></span>
          <ng-container [ngTemplateOutlet]="node" [ngTemplateOutletContext]="{ $implicit: item }" />
        </li>
      }
    </ul>
  `,
  host: {
    'aria-hidden': 'true',
    class:
      'grid items-center gap-y-5 xl:grid-cols-[minmax(0,0.72fr)_minmax(0,1.5fr)_minmax(0,0.72fr)]',
  },
})
export class PlatformMap {
  readonly marks = input.required<Situation['marks']>();
  /** Degrees the wheel of the vault has turned. */
  readonly turn = input(0);
  protected readonly map = MAP;

  protected mark(part: MapPart): string | undefined {
    return this.marks()[part];
  }
}
