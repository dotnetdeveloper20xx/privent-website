import { Component, input } from '@angular/core';
import { Situation } from '../../content/home';

/**
 * Decorative moving picture of a situation, before and after the fix. Every movement plays once and
 * stops within five seconds. The theme switches movement off for people who ask for less of it, and
 * each picture is complete without it.
 */
@Component({
  selector: 'app-situation-picture',
  template: `
    <svg
      viewBox="0 0 560 270"
      class="h-full max-h-[26rem] w-full"
      fill="none"
      stroke="currentColor"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <defs>
        <g id="situation-person">
          <circle cy="-32" r="17" />
          <path d="M-29 32c0-32 12-46 29-46s29 14 29 46z" />
        </g>
        <g id="situation-server">
          <rect x="-46" y="-34" width="92" height="30" rx="8" />
          <rect x="-46" y="4" width="92" height="30" rx="8" />
          <path d="M-30-19h1M-30 19h1M-10-19h38M-10 19h38" />
        </g>
        <g id="situation-key">
          <circle cx="-14" r="11" />
          <path d="M-3 0h30M18 0v10M27 0v8" />
        </g>
      </defs>

      @switch (name()) {
        @case ('leaver') {
          <path class="fill-white" d="M56 48h92v176H56z" />
          <path d="M36 224h500" />
          <path class="fill-tint" d="M56 48l58 22v176l-58-22z" />
          <circle cx="100" cy="150" r="4" />
          <use href="#situation-person" x="206" y="190" class="leave fill-white" />
          <rect x="296" y="54" width="224" height="140" rx="16" class="fill-white" />
          <use
            href="#situation-person"
            x="0"
            y="0"
            class="fill-tint"
            transform="translate(344 118) scale(.8)"
          />
          <path class="text-lilac" d="M388 96h104M388 118h70" />
          @if (fixed()) {
            <g class="late text-ok">
              <rect x="318" y="146" width="180" height="34" rx="17" class="fill-ok-soft" />
              <text x="408" y="170">Closed</text>
              <path d="M494 58h40v32h-40zM501 58v-9a13 13 0 0 1 26 0v9" class="fill-ok-soft" />
            </g>
          } @else {
            <g class="late text-critical">
              <rect x="318" y="146" width="180" height="34" rx="17" class="fill-white" />
              <text x="408" y="170">Signed in, 02:14</text>
            </g>
            <path class="late fill-wash-yellow" d="M520 14a24 24 0 1 0 22 36 20 20 0 0 1-22-36z" />
          }
        }
        @case ('server') {
          <g class="text-lilac">
            <path d="M170 78h110M170 192h110" />
          </g>
          @if (fixed()) {
            <path class="flow text-ok" d="M170 192h60q30 0 30-60t30-90h84" />
            <path class="flow text-ok" d="M170 192h60q30 0 30-30t30-30h84" />
            <path class="flow text-ok" d="M170 192h60q30 0 30 15t30 15h84" />
          } @else {
            <g class="cut text-muted">
              <path d="M170 78h60q30 0 30-18t30-18h84M170 78h60q30 0 30 27t30 27h84" />
              <path d="M170 78h60q30 0 30 72t30 72h84" />
            </g>
          }
          <use href="#situation-server" x="118" y="78" class="fade fill-white" />
          <g class="late text-critical">
            <circle cx="164" cy="42" r="17" class="fill-white" />
            <path d="M157 35l14 14M171 35l-14 14" />
          </g>
          <use
            href="#situation-server"
            x="118"
            y="192"
            [attr.class]="fixed() ? 'late fill-ok-soft text-ok' : 'fill-white text-lilac'"
          />
          @for (y of rows; track y) {
            <rect x="374" [attr.y]="y - 28" width="130" height="56" rx="12" class="fill-white" />
            <use href="#situation-key" x="412" [attr.y]="y" />
            @if (fixed()) {
              <path class="late text-ok" [attr.d]="'M458 ' + y + 'l9 9 16-18'" />
            } @else {
              <path
                class="late text-critical"
                [attr.d]="'M462 ' + (y - 9) + 'l18 18m0-18l-18 18'"
              />
            }
          }
          @if (fixed()) {
            <path
              class="ring fill-wash-yellow"
              d="M34 70c0-20 26-20 26 0 0 16 8 18 8 24H26c0-6 8-8 8-24zM42 102h10"
            />
          }
        }
        @case ('shared') {
          @for (person of people; track person.name) {
            <use href="#situation-person" x="70" [attr.y]="person.y" class="fill-white" />
            @if (fixed()) {
              <path class="flow text-ok" [attr.d]="'M112 ' + person.y + 'h196'" />
              <g class="late">
                <rect
                  x="130"
                  [attr.y]="person.y - 18"
                  width="92"
                  height="36"
                  rx="18"
                  class="fill-white"
                />
                <text x="176" [attr.y]="person.y + 7">{{ person.name }}</text>
              </g>
              <g class="late">
                <rect
                  x="310"
                  [attr.y]="person.y - 28"
                  width="226"
                  height="56"
                  rx="12"
                  class="fill-white"
                />
                <text x="423" [attr.y]="person.y + 7">{{ person.name }} {{ person.did }}</text>
              </g>
            } @else {
              <path
                class="text-muted"
                [attr.d]="'M112 ' + person.y + 'Q170 ' + person.y + ' 196 138'"
              />
            }
          }
          @if (!fixed()) {
            <circle cx="234" cy="138" r="38" class="fill-wash-yellow" />
            <use href="#situation-key" x="229" y="138" />
            <path class="text-muted" d="M274 138h52" />
            <g class="late">
              <rect x="328" y="100" width="206" height="76" rx="14" class="fill-white" />
              <text x="431" y="132">admin</text>
              <text x="431" y="158">deleted it</text>
            </g>
            <text class="late big text-critical" x="431" y="82">Who?</text>
          }
        }
        @case ('emergency') {
          <path d="M36 236h488" />
          <path class="fill-white" d="M64 92h170v110H64z" />
          <path class="fill-tint" d="M64 92l85 62 85-62" />
          <circle cx="149" cy="152" r="13" class="fill-wash-yellow" />
          <g class="slide">
            <use href="#situation-key" transform="translate(294 158) scale(1.35)" />
          </g>
          @if (fixed()) {
            <g class="text-ok">
              <path class="open fill-none" d="M400 124V86a40 40 0 0 1 80 0v8" />
              <rect x="378" y="124" width="124" height="98" rx="16" class="fill-ok-soft" />
              <path class="late" d="M418 172l16 16 30-34" />
            </g>
            <g class="late">
              <rect x="112" y="14" width="74" height="62" rx="10" class="fill-white" />
              <path d="M112 34h74M130 6v16M168 6v16" />
              <path class="text-ok" d="M136 54l9 9 17-19" />
            </g>
          } @else {
            <g class="shake">
              <path d="M400 124V86a40 40 0 0 1 80 0v38" />
              <rect x="378" y="124" width="124" height="98" rx="16" class="fill-white" />
              <path class="late text-critical" d="M424 156l32 32M456 156l-32 32" />
            </g>
            <text class="late text-critical" x="149" y="62">2019</text>
          }
        }
      }
    </svg>
  `,
  styles: `
    text {
      font: 700 21px var(--font-sans);
      fill: currentColor;
      stroke: none;
      text-anchor: middle;
    }

    .big {
      font-size: 34px;
    }

    .late {
      animation: arrive 0.5s 1.3s backwards;
    }

    .leave {
      animation: leave 1.4s ease-in-out backwards;
    }

    .fade {
      opacity: 0.45;
      animation: fade 1.2s 0.3s backwards;
    }

    .cut {
      stroke-dasharray: 5 12;
      animation: cut 1.3s backwards;
    }

    .flow {
      stroke-dasharray: 420;
      animation: flow 1.3s ease-out backwards;
    }

    .slide {
      animation: slide 1.1s ease-out backwards;
    }

    .shake {
      transform-origin: 440px 170px;
      animation: shake 0.5s 1.1s 2;
    }

    .open {
      transform-origin: 400px 124px;
      animation: open 0.7s 1s backwards;
    }

    .ring {
      transform-origin: 47px 60px;
      animation: shake 0.5s 1.5s 3;
    }

    @keyframes arrive {
      from {
        opacity: 0;
        translate: 0 8px;
      }
    }

    @keyframes leave {
      from {
        translate: 76px 0;
      }
    }

    @keyframes fade {
      from {
        opacity: 1;
      }
    }

    @keyframes cut {
      from {
        stroke-dasharray: 12 0;
      }
    }

    @keyframes flow {
      from {
        stroke-dashoffset: 420;
      }
    }

    @keyframes slide {
      from {
        translate: -120px 0;
        opacity: 0;
      }
    }

    @keyframes shake {
      25% {
        rotate: -4deg;
      }

      75% {
        rotate: 4deg;
      }
    }

    @keyframes open {
      from {
        translate: 0 14px;
      }
    }
  `,
  host: { class: 'grid place-items-center overflow-hidden rounded-control text-navy' },
})
export class SituationPicture {
  readonly name = input.required<Situation['slug']>();
  readonly fixed = input.required<boolean>();

  protected readonly rows = [42, 132, 222];
  /** Invented names. */
  protected readonly people = [
    { name: 'Sam', did: 'signed in', y: 48 },
    { name: 'Kim', did: 'made a change', y: 138 },
    { name: 'Ana', did: 'deleted it', y: 228 },
  ];
}
