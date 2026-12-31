export const VIDEO_APPS = ['Zoom', 'Microsoft Teams', 'Google Meet'] as const;

/** Every half hour from 07:00 to 21:00, in London time. We take no calls outside these hours. */
const HALF_HOURS = Array.from({ length: 29 }, (_, index) => {
  const hour = String(7 + Math.floor(index / 2)).padStart(2, '0');
  return `${hour}:${index % 2 ? '30' : '00'}`;
});

export const LAST_CALL_TIME = HALF_HOURS[HALF_HOURS.length - 1];

export const CALL_TIMES = [
  { name: 'Morning', times: HALF_HOURS.filter((time) => time < '12:00') },
  { name: 'Afternoon', times: HALF_HOURS.filter((time) => time >= '12:00' && time < '18:00') },
  { name: 'Evening', times: HALF_HOURS.filter((time) => time >= '18:00') },
];

export interface CallStep {
  readonly title: string;
  readonly text: string;
}

/** What happens to a request. Nothing is booked until we confirm it, and we promise no reply time. */
export const VIDEO_CALL_STEPS: readonly CallStep[] = [
  {
    title: 'You suggest times',
    text: 'One to three that suit you, and what you would like to discuss.',
  },
  {
    title: 'We check our calendar',
    text: 'We reply by email. If we are not available at those times, we suggest others.',
  },
  {
    title: 'You get the link',
    text: 'Once a time is agreed, we send you the link to join.',
  },
];
