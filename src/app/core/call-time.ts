/** A day and a time, as a date field and a time field give them: "2027-01-05" and "10:30". */
export interface CallTime {
  readonly date: string;
  readonly time: string;
}

/** The moment on the clock of the visitor's device. */
export function momentOf({ date, time }: CallTime): Date {
  return new Date(`${date}T${time}`);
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
