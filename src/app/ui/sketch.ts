import { Component, input } from '@angular/core';
import { Doodle, DoodleName } from './doodle';

/** Decorative pencil drawing of somebody at a drawing board. The people are drawn, not real. */
@Component({
  selector: 'app-sketch',
  imports: [Doodle],
  template: `
    <svg
      viewBox="0 0 520 330"
      class="sketch h-auto w-full"
      fill="none"
      stroke="currentColor"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <g filter="url(#pencil)">
        <!-- The board on its stand -->
        <path d="M262 262l-18 60M452 262l20 60M356 262v50M352 30V14" />
        <path class="fill-white" d="M212 32l288-4 3 232-290 4z" />
        <path d="M208 28l296-3M206 266l300-3" />
        <g transform="translate(222 46) scale(1.13)" [appDoodle]="name()" />

        @if (person() === 'one') {
          <path
            class="wash"
            d="M58 176c18-12 72-14 90 0 14 34 12 90 12 146H42c0-60 2-112 16-146z"
          />
          <path
            class="hatch"
            d="M64 80c-6 34-10 48-2 62M70 62c12-20 48-26 64 0M140 84c6 26 8 42 2 58M72 56c-8 20-12 44-10 66M134 58c8 20 12 44 10 64M80 50c14-10 32-10 46 0"
          />
          <path d="M74 88c0-36 58-38 60 0 2 34-12 54-30 54S74 124 74 88z" />
          <path d="M74 88c-14-52 74-64 62 2M76 84c22 0 38-8 44-22 4 12 8 18 14 22" />
          <path
            d="M66 74c-10 30-12 54-6 72 8 0 14-4 18-10M140 76c10 28 12 52 6 70-8 0-14-4-18-10"
          />
          <path d="M92 138v18M118 138v18M92 154c8 10 18 10 26 0" />
          <path d="M92 156c-22 4-36 14-40 40-6 40-10 84-10 126M118 156c22 4 32 8 42 22" />
          <path d="M160 178l44-34M146 214c16-4 42-28 66-60M150 208c4 40 8 76 8 114" />
          <path d="M204 144c4-8 12-14 18-12s2 10-2 16-6 8-10 8M218 134l18-16M222 140l17-18" />
          <path
            d="M52 204c-14 30-22 56-14 68 8 10 40 4 58-4M62 224c-6 14-10 24-8 30 12 2 26-2 38-6"
          />
          <path d="M92 236h36v44H92zM98 248h22M98 258h16M98 268h20" class="fill-white" />
        } @else {
          <path
            class="wash"
            d="M56 174c24-12 74-12 94 2 10 34 10 90 10 146H40c0-60 2-112 16-148z"
          />
          <path
            class="hatch"
            d="M72 72c4-24 24-32 40-28M80 62c8-14 26-20 40-12M96 52c10-8 24-8 34 2M80 116c2 18 14 28 24 28M86 122c4 12 12 18 20 18M126 116c-2 16-10 26-20 28"
          />
          <path d="M74 88c0-34 60-36 60 0 0 36-12 56-30 56S74 124 74 88z" />
          <path d="M72 88c-10-56 84-60 64 0M74 80c10-2 20-8 24-18 10 10 26 10 36 18" />
          <path d="M76 104c2 26 12 42 28 42s28-16 28-42c-8 12-14 14-28 14s-22-4-28-14z" />
          <path
            d="M90 142v14M120 142v14M90 154l14 16 16-16M104 170v150M100 190h1M100 220h1M100 250h1"
          />
          <path d="M90 156c-24 4-34 12-40 40-6 40-10 84-10 126M120 156c20 4 30 8 40 22" />
          <path d="M160 178l44-34M146 214c16-4 42-28 66-60M150 208c4 40 8 76 8 114" />
          <path d="M204 144c4-8 12-14 18-12s2 10-2 16-6 8-10 8M218 134l18-16M222 140l17-18" />
          <path d="M50 206c-14 34-18 62-12 116M68 220c-4 30-6 60-6 102" />
        }
        <!-- Face -->
        <circle cx="93" cy="94" r="9.5" />
        <circle cx="117" cy="94" r="9.5" />
        <path
          d="M102.5 93h5M84 92l-9-3M126 92l8-3M88 79c3-3 8-3 11-1M112 78c3-2 8-2 10 1M106 98l3 9-5 1"
        />
        <path class="thick" d="M94 94v1M117 94v1" />
        <path d="M95 118c6 8 16 7 21-1" />
        <path d="M20 324c120-6 300 4 480-2" />
      </g>
    </svg>
  `,
  host: { class: 'block' },
})
export class Sketch {
  readonly name = input.required<DoodleName>();
  /** Which of the two drawn people is at the board. */
  readonly person = input<'one' | 'two'>('one');
}
