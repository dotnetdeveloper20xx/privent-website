import { Component } from '@angular/core';

/** The face of the automatic assistant: a small robot with a keyhole, so nobody takes it for a person. */
@Component({
  selector: 'app-bot-face',
  template: `
    <svg viewBox="0 0 48 48" class="size-full" aria-hidden="true">
      <path
        class="stroke-lilac"
        fill="none"
        stroke-width="2.5"
        stroke-linecap="round"
        d="M24 12V6M5 23v8M43 23v8"
      />
      <circle class="fill-lilac" cx="24" cy="5" r="3" />
      <rect class="fill-white" x="9" y="12" width="30" height="28" rx="10" />
      <rect class="fill-navy" x="13" y="17" width="22" height="13" rx="6.5" />
      <g class="fill-lilac origin-[1.5rem_1.4688rem] animate-[blink_5s_infinite]">
        <circle cx="19" cy="23.5" r="2.6" />
        <circle cx="29" cy="23.5" r="2.6" />
      </g>
      <path class="fill-brand" d="M24 32a2 2 0 0 1 1 3.7l.5 2.3h-3l.5-2.3a2 2 0 0 1 1-3.7z" />
    </svg>
  `,
  host: { class: 'block shrink-0' },
})
export class BotFace {}
