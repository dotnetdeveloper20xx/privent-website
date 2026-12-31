import { Component } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatCalendarHeader } from '@angular/material/datepicker';
import { Icon } from './icon';

/** Top of the calendar. The name of the first button includes the month, as it is on the button. */
@Component({
  selector: 'app-calendar-header',
  imports: [Icon, MatIconButton],
  template: `
    <div class="flex items-center px-2 pt-2">
      <button
        type="button"
        class="mr-auto flex min-h-11 cursor-pointer items-center gap-1 rounded-control px-3 font-semibold text-navy hover:bg-tint"
        aria-live="polite"
        [attr.aria-label]="periodButtonText + '. ' + periodButtonLabel"
        (click)="currentPeriodClicked()"
      >
        {{ periodButtonText }}
        <app-icon name="keyboard_arrow_down" />
      </button>
      <button
        matIconButton
        type="button"
        disabledInteractive
        [disabled]="!previousEnabled()"
        [attr.aria-label]="prevButtonLabel"
        (click)="previousClicked()"
      >
        <app-icon class="rotate-90" name="keyboard_arrow_down" />
      </button>
      <button
        matIconButton
        type="button"
        disabledInteractive
        [disabled]="!nextEnabled()"
        [attr.aria-label]="nextButtonLabel"
        (click)="nextClicked()"
      >
        <app-icon class="-rotate-90" name="keyboard_arrow_down" />
      </button>
    </div>
  `,
})
export class CalendarHeader extends MatCalendarHeader<Date> {}
