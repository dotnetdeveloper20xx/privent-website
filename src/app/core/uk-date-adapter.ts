import { Injectable } from '@angular/core';
import { NativeDateAdapter } from '@angular/material/core';
import { londonNow } from './call-time';

/** Dates for the calendar in the UK order: 05/01/2027 is 5 January, and a week starts on Monday. */
@Injectable()
export class UkDateAdapter extends NativeDateAdapter {
  constructor() {
    super();
    this.setLocale('en-GB');
  }

  /** Today in London, which can be yesterday or tomorrow where the visitor is. */
  override today(): Date {
    return londonNow().date;
  }

  override getFirstDayOfWeek(): number {
    return 1;
  }

  /** Reads what a visitor types. The adapter it extends would read the month first. */
  override parse(value: unknown): Date | null {
    if (typeof value !== 'string' || !value.trim()) {
      return null;
    }
    const [, day, month, year] = /^(\d{1,2})[/. -](\d{1,2})[/. -](\d{4})$/.exec(value.trim()) ?? [];
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    return date.getMonth() === Number(month) - 1 ? date : this.invalid();
  }
}
