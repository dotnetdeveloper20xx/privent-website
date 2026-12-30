export const VIDEO_APPS = ['Zoom', 'Microsoft Teams', 'Google Meet'] as const;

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
