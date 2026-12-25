import { Component } from '@angular/core';
import { EXAMPLE_NOTE } from '../content/client-check';

/** Navy window that holds examples from the PRiVENT Client Check app. */
@Component({
  selector: 'app-client-check-frame',
  template: `
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
      <p class="text-lg font-bold">Client Check</p>
      <span
        class="inline-flex min-h-8 items-center rounded-2xl bg-ok-soft px-3.5 font-semibold text-ok"
        >Read only</span
      >
    </div>
    <ng-content />
    <p class="text-on-navy">{{ note }}</p>
  `,
  host: {
    class:
      'flex min-w-0 flex-col gap-4 navy-field rounded-panel p-[clamp(14px,2vw,26px)] text-white',
  },
})
export class ClientCheckFrame {
  protected readonly note = EXAMPLE_NOTE;
}
