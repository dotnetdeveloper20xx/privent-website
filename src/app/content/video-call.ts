export const VIDEO_APPS = ['Zoom', 'Microsoft Teams', 'Google Meet'] as const;

const PARTS_OF_DAY = [
  { name: 'Morning', from: 6 },
  { name: 'Afternoon', from: 12 },
  { name: 'Evening', from: 18 },
  { name: 'Night', from: 0 },
] as const;

/** Every half hour of the day, because the visitor may be in another time zone. */
export const CALL_TIMES = PARTS_OF_DAY.map(({ name, from }) => ({
  name,
  times: Array.from({ length: 12 }, (_, index) => {
    const hour = String(from + Math.floor(index / 2)).padStart(2, '0');
    return `${hour}:${index % 2 ? '30' : '00'}`;
  }),
}));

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
