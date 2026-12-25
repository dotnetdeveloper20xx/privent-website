import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-logo',
  imports: [RouterLink],
  template: `
    <a
      routerLink="/"
      class="inline-flex min-h-11 items-center gap-3 text-[21px] font-bold text-navy"
    >
      <span
        aria-hidden="true"
        class="grid size-[42px] place-items-center rounded-[11px] bg-navy text-[19px] text-white"
        >P</span
      >
      PRiVENT
    </a>
  `,
})
export class Logo {}
