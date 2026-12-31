/**
 * A day from the calendar and a time from the list, such as "10:30". Both start empty.
 * They are London time wherever the visitor is, so nothing here converts them.
 */
export interface CallTime {
  readonly date: Date | null;
  readonly time: string;
}

/** What a clock in London shows at this moment, as a day for the calendar and a time. */
export function londonNow(now = new Date()): { readonly date: Date; readonly time: string } {
  const [day, time] = now.toLocaleString('en-GB', { timeZone: 'Europe/London' }).split(', ');
  const [date, month, year] = day.split('/').map(Number);
  return { date: new Date(year, month - 1, date), time: time.slice(0, 5) };
}

/** Whether London has still to reach this time. Without a time, the whole day counts. */
export function isToCome({ date, time }: CallTime, now = londonNow()): boolean {
  const days = (date?.getTime() ?? NaN) - now.date.getTime();
  return days > 0 || (days === 0 && (!time || time > now.time));
}

/** "Tuesday 5 January 2027, 12:00 London, UK time" */
export function callTimeText({ date, time }: CallTime): string {
  const day = date?.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return `${day?.replace(',', '')}, ${time} London, UK time`;
}
