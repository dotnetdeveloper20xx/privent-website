import { Component } from '@angular/core';
import { EXAMPLE_NOTE } from '../content/client-check';

/** Window that holds examples from the PRiVENT Client Check app. */
@Component({
  selector: 'app-client-check-frame',
  template: `
    <div
      class="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-white px-[clamp(0.875rem,2vw,1.5rem)] py-3"
    >
      <span aria-hidden="true" class="flex gap-1.5">
        <span class="size-3 rounded-full bg-lilac"></span>
        <span class="size-3 rounded-full bg-lilac/70"></span>
        <span class="size-3 rounded-full bg-lilac/40"></span>
      </span>
      <p class="text-lg font-bold">Client Check</p>
      <span
        class="ml-auto inline-flex min-h-8 items-center rounded-full bg-ok-soft px-3.5 font-semibold text-ok"
        >Read only</span
      >
    </div>
    <div class="flex flex-col gap-4 p-[clamp(0.875rem,2vw,1.5rem)]">
      <ng-content />
      <p class="text-muted">{{ note }}</p>
    </div>
  `,
  host: {
    class:
      'block min-w-0 overflow-hidden rounded-panel border border-lilac bg-canvas text-navy shadow-[0_24px_60px_rgb(24_35_93/0.16)]',
  },
})
export class ClientCheckFrame {
  protected readonly note = EXAMPLE_NOTE;
}
