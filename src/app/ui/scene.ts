import { Component, input } from '@angular/core';

export type SceneName =
  | 'bank'
  | 'globe'
  | 'partners'
  | 'vault'
  | 'path'
  | 'screen'
  | 'pages'
  | 'rename'
  | 'cloud'
  | 'agents'
  | 'plugin'
  | 'steps'
  | 'pulse'
  | 'evidence';

/** Decorative line drawings for navy backgrounds. Add the class scene-light on a light one. */
@Component({
  selector: 'app-scene',
  template: `
    <svg
      viewBox="0 0 360 240"
      class="h-auto w-full"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @switch (name()) {
        @case ('bank') {
          <g class="text-lilac/45" stroke="currentColor">
            <path
              d="M20 214V120h44v94M40 138v1M40 158v1M40 178v1M64 214V84h34v130M81 102v1M81 122v1"
            />
            <path d="M340 214V106h-40v108M320 126v1M320 146v1M320 166v1M300 214V70h-36v36" />
          </g>
          <path
            class="text-white"
            stroke="currentColor"
            d="M92 104 180 54l88 50zM104 104v12h152v-12"
          />
          <path
            class="text-white"
            stroke="currentColor"
            d="M118 116v76M134 116v76M172 116v76M188 116v76M226 116v76M242 116v76M104 192h152M94 204h172M84 216h192"
          />
          <circle cx="180" cy="84" r="9" class="fill-brand" />
        }
        @case ('globe') {
          <g class="text-white" stroke="currentColor">
            <circle cx="180" cy="122" r="92" />
            <ellipse cx="180" cy="122" rx="40" ry="92" />
            <path d="M88 122h184M101 76h158M101 168h158" />
          </g>
          <g class="text-lilac" stroke="currentColor">
            <path
              d="M118 92Q176 22 246 84M246 84Q290 128 222 176M118 92Q92 150 150 182"
              stroke-dasharray="2 9"
            />
          </g>
          <g class="fill-brand text-white" stroke="currentColor">
            <circle cx="118" cy="92" r="9" />
            <circle cx="246" cy="84" r="9" />
            <circle cx="222" cy="176" r="9" />
            <circle cx="150" cy="182" r="9" />
          </g>
        }
        @case ('partners') {
          <path
            class="text-lilac/70"
            stroke="currentColor"
            d="M180 120 76 62M180 120 284 62M180 120 76 182M180 120l104 62M76 62v120M284 62v120"
          />
          <g class="fill-navy text-white" stroke="currentColor">
            <circle cx="180" cy="120" r="42" class="fill-brand" />
            <circle cx="76" cy="62" r="27" />
            <circle cx="284" cy="62" r="27" />
            <circle cx="76" cy="182" r="27" />
            <circle cx="284" cy="182" r="27" />
          </g>
          <g class="text-white" stroke="currentColor">
            <circle cx="180" cy="110" r="10" />
            <path d="M160 140q20-24 40 0" />
            <path d="m65 62 8 8 14-15M273 62l8 8 14-15M65 182l8 8 14-15M273 182l8 8 14-15" />
          </g>
        }
        @case ('vault') {
          <rect
            x="84"
            y="28"
            width="192"
            height="180"
            rx="20"
            class="text-white"
            stroke="currentColor"
          />
          <rect
            x="100"
            y="44"
            width="160"
            height="148"
            rx="12"
            class="text-lilac/60"
            stroke="currentColor"
          />
          <g class="text-white" stroke="currentColor">
            <circle cx="180" cy="118" r="44" class="fill-brand" />
            <circle cx="180" cy="118" r="12" />
            <path
              d="M180 106V74M180 130v32M168 118h-32M192 118h32M104 208v14M256 208v14M84 78h-9v28h9M84 132h-9v28h9"
            />
          </g>
          <path
            class="text-lilac/60"
            stroke="currentColor"
            stroke-dasharray="2 9"
            d="M20 118h48M292 118h48"
          />
        }
        @case ('path') {
          <path
            class="text-lilac/70"
            stroke="currentColor"
            d="M30 206h64v-42h64v-42h64V80h64V38h48"
          />
          <g class="fill-navy text-white" stroke="currentColor">
            <circle cx="62" cy="206" r="15" />
            <circle cx="126" cy="164" r="15" />
            <circle cx="190" cy="122" r="15" />
            <circle cx="254" cy="80" r="15" />
            <circle cx="318" cy="38" r="17" class="fill-brand" />
          </g>
          <path
            class="text-white"
            stroke="currentColor"
            d="m56 206 5 5 8-9M120 164l5 5 8-9M184 122l5 5 8-9M248 80l5 5 8-9M311 38l6 6 9-11"
          />
        }
        @case ('screen') {
          <rect
            x="54"
            y="28"
            width="252"
            height="158"
            rx="16"
            class="text-white"
            stroke="currentColor"
          />
          <path class="text-lilac/60" stroke="currentColor" d="M54 58h252M110 58v128" />
          <path
            class="text-white"
            stroke="currentColor"
            d="M150 212h60M180 186v26M70 43h1M82 43h1M94 43h1"
          />
          <path class="text-lilac" stroke="currentColor" d="M70 80h24M70 98h24M70 116h24" />
          <g class="fill-brand text-white" stroke="currentColor">
            <rect x="132" y="126" width="22" height="42" rx="4" />
            <rect x="168" y="104" width="22" height="64" rx="4" />
            <rect x="204" y="82" width="22" height="86" rx="4" />
          </g>
          <path class="text-white" stroke="currentColor" d="m250 124 12 12 22-26" />
        }
        @case ('pages') {
          <rect
            x="138"
            y="26"
            width="150"
            height="176"
            rx="14"
            class="text-lilac/60"
            stroke="currentColor"
          />
          <rect
            x="84"
            y="42"
            width="160"
            height="176"
            rx="14"
            class="fill-navy text-white"
            stroke="currentColor"
          />
          <rect
            x="104"
            y="62"
            width="120"
            height="52"
            rx="8"
            class="fill-brand text-white"
            stroke="currentColor"
          />
          <path class="text-white" stroke="currentColor" d="M104 136h120M104 156h120M104 176h76" />
        }
        @case ('rename') {
          <rect
            x="34"
            y="54"
            width="122"
            height="122"
            rx="22"
            class="text-lilac/70"
            stroke="currentColor"
            stroke-dasharray="3 10"
          />
          <circle cx="95" cy="104" r="19" class="text-lilac/70" stroke="currentColor" />
          <path class="text-lilac/70" stroke="currentColor" d="M95 123v26" />
          <path class="text-white" stroke="currentColor" d="M170 115h32m-12-12 12 12-12 12" />
          <rect
            x="216"
            y="54"
            width="122"
            height="122"
            rx="22"
            class="fill-brand text-white"
            stroke="currentColor"
          />
          <circle cx="277" cy="104" r="19" class="text-white" stroke="currentColor" />
          <path class="text-white" stroke="currentColor" d="M277 123v26" />
        }
        @case ('cloud') {
          <g class="text-lilac/70" stroke="currentColor">
            <rect x="34" y="96" width="92" height="34" rx="8" />
            <rect x="34" y="138" width="92" height="34" rx="8" />
            <rect x="34" y="180" width="92" height="34" rx="8" />
            <path d="M50 113h1M50 155h1M50 197h1M76 113h34M76 155h34M76 197h34" />
          </g>
          <path
            class="text-white"
            stroke="currentColor"
            stroke-dasharray="2 9"
            d="M142 150q34-6 44-40"
          />
          <path class="text-white" stroke="currentColor" d="m176 118 11-12 8 14" />
          <path
            class="fill-brand text-white"
            stroke="currentColor"
            d="M212 132a36 36 0 0 1 4-71 48 48 0 0 1 90 10 31 31 0 0 1 2 61z"
          />
          <path class="text-white" stroke="currentColor" d="m244 98 13 13 26-28" />
        }
        @case ('agents') {
          <path
            class="text-lilac/70"
            stroke="currentColor"
            d="M180 74v40M180 114H74v30M180 114h106v30M180 114v30"
          />
          <circle cx="180" cy="46" r="28" class="fill-brand text-white" stroke="currentColor" />
          <circle cx="180" cy="39" r="8" class="text-white" stroke="currentColor" />
          <path class="text-white" stroke="currentColor" d="M166 60q14-16 28 0" />
          <g class="text-white" stroke="currentColor">
            <rect x="44" y="146" width="60" height="50" rx="12" />
            <rect x="150" y="146" width="60" height="50" rx="12" />
            <rect x="256" y="146" width="60" height="50" rx="12" />
            <path
              d="M63 166v4M85 166v4M169 166v4M191 166v4M275 166v4M297 166v4M66 184h16M172 184h16M278 184h16"
            />
          </g>
        }
        @case ('plugin') {
          <rect
            x="30"
            y="66"
            width="104"
            height="108"
            rx="18"
            class="text-white"
            stroke="currentColor"
          />
          <path class="text-lilac/70" stroke="currentColor" d="M50 92h64M50 112h64M50 132h40" />
          <path
            class="text-white"
            stroke="currentColor"
            d="M134 120h30M164 92v56h22a28 28 0 0 0 0-56zM214 108h16M214 132h16"
          />
          <rect
            x="246"
            y="66"
            width="84"
            height="108"
            rx="18"
            class="fill-brand text-white"
            stroke="currentColor"
          />
          <path
            class="text-white"
            stroke="currentColor"
            d="M230 98h16M230 142h16M230 98v44M272 112v16M304 112v16"
          />
        }
        @case ('steps') {
          <path class="text-lilac/70" stroke="currentColor" d="M40 204h280" />
          <g class="text-white" stroke="currentColor">
            <rect x="52" y="158" width="58" height="46" rx="8" />
            <rect x="124" y="124" width="58" height="80" rx="8" />
            <rect x="196" y="90" width="58" height="114" rx="8" />
          </g>
          <rect
            x="268"
            y="50"
            width="58"
            height="154"
            rx="8"
            class="fill-brand text-white"
            stroke="currentColor"
          />
          <path class="text-white" stroke="currentColor" d="M297 104V76m-11 11 11-11 11 11" />
          <path
            class="text-lilac/70"
            stroke="currentColor"
            stroke-dasharray="2 9"
            d="M80 140q80-20 170-94"
          />
        }
        @case ('pulse') {
          <rect
            x="44"
            y="40"
            width="272"
            height="150"
            rx="18"
            class="text-white"
            stroke="currentColor"
          />
          <path
            class="text-lilac/70"
            stroke="currentColor"
            d="M64 84h232M64 146h232"
            stroke-dasharray="2 9"
          />
          <path
            class="text-white"
            stroke="currentColor"
            d="M64 116h50l16-38 24 74 20-48 12 12h30"
          />
          <circle cx="258" cy="116" r="30" class="fill-brand text-white" stroke="currentColor" />
          <path class="text-white" stroke="currentColor" d="M258 102v16M258 129v1" />
        }
        @case ('evidence') {
          <rect
            x="70"
            y="30"
            width="164"
            height="184"
            rx="16"
            class="text-white"
            stroke="currentColor"
          />
          <rect
            x="116"
            y="18"
            width="72"
            height="26"
            rx="9"
            class="fill-brand text-white"
            stroke="currentColor"
          />
          <path
            class="text-white"
            stroke="currentColor"
            d="m92 78 7 7 13-15M92 118l7 7 13-15M92 158l7 7 13-15"
          />
          <path class="text-lilac/70" stroke="currentColor" d="M130 80h80M130 120h80M130 160h44" />
          <circle cx="244" cy="152" r="36" class="fill-brand text-white" stroke="currentColor" />
          <path class="text-white" stroke="currentColor" d="m270 178 34 34M230 152l10 10 19-22" />
        }
      }
    </svg>
  `,
  host: { class: 'block' },
})
export class Scene {
  readonly name = input.required<SceneName>();
}
