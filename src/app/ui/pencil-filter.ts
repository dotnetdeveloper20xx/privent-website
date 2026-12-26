import { Component } from '@angular/core';

/** The pencil effect that every sketch on the page refers to: an uneven line with a little grain. */
@Component({
  selector: 'app-pencil-filter',
  template: `
    <svg width="0" height="0" class="absolute" aria-hidden="true">
      <filter id="pencil" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" result="wobble" />
        <feDisplacementMap in="SourceGraphic" in2="wobble" scale="4.5" result="line" />
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.55" result="grain" />
        <feComposite in="line" in2="grain" operator="in" />
      </filter>
    </svg>
  `,
})
export class PencilFilter {}
