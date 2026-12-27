import { Component } from '@angular/core';
import { FINDINGS } from '../content/client-check';
import { Severity } from './severity';

/** Example findings from the Client Check app, most serious first. */
@Component({
  selector: 'app-finding-list',
  imports: [Severity],
  template: `
    <h3>Fix first</h3>
    <ul class="flex grow flex-col">
      @for (finding of findings; track finding.title) {
        <li
          class="flex grow flex-wrap content-center items-baseline gap-x-5 gap-y-1.5 border-t border-line py-[0.9375rem] text-body first:border-t-0"
        >
          <app-severity class="w-24 font-semibold" [level]="finding.severity" />
          <span class="flex flex-[1_1_13.75rem] flex-col gap-0.5">
            <strong class="text-[1.0625rem]">{{ finding.title }}</strong>
            <span class="text-muted">{{ finding.text }}</span>
          </span>
          <span>{{ finding.due }}</span>
        </li>
      }
    </ul>
  `,
  host: { class: 'card flex flex-col gap-2 p-[1.375rem]! text-navy' },
})
export class FindingList {
  protected readonly findings = FINDINGS;
}
