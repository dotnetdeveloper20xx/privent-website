/** A day from the calendar and a time from the list, such as "10:30". Both start empty. */
export interface CallTime {
  readonly date: Date | null;
  readonly time: string;
}

/** The moment on the clock of the visitor's device. */
export function momentOf({ date, time }: CallTime): Date {
  const moment = new Date(date ?? NaN);
  const [hours, minutes] = time.split(':').map(Number);
  moment.setHours(hours, minutes);
  return moment;
}

function dayAndTime(moment: Date, timeZone?: string): readonly [string, string] {
  const day = moment.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
  });
  const time = moment.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  });
  return [day.replace(',', ''), time];
}

/** The time in the UK, and on the visitor's own clock where that is different: "(10:00 in New York)". */
export function callTimeText(callTime: CallTime): string {
  const moment = momentOf(callTime);
  const [day, time] = dayAndTime(moment, 'Europe/London');
  const [ownDay, ownTime] = dayAndTime(moment);
  const uk = `${day}, ${time} UK time`;
  if (day === ownDay && time === ownTime) {
    return uk;
  }
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const place = zone.split('/').at(-1)?.replaceAll('_', ' ');
  return `${uk} (${day === ownDay ? '' : `${ownDay}, `}${ownTime} in ${place})`;
}
