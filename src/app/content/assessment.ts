import { Point } from './point';

export const ASSESSMENT_SCOPE: readonly Point[] = [
  { title: 'Platform health', text: 'Version, configuration, performance and resilience' },
  { title: 'Coverage', text: 'Which privileged accounts are protected and which are not' },
  { title: 'Everyday use', text: 'Onboarding, rotation, sessions and how teams work around them' },
  { title: 'Audit readiness', text: 'Whether you could show evidence today' },
];

export const ASSESSMENT_NOTE =
  '[[Please confirm this scope, how long it takes and what the client receives]]';

export const RESPONSE_TIME = '[[response time]]';

export const PRIVACY_NOTE = '[[Link to the privacy notice]]';

export const SETUPS = [
  'Self-hosted',
  'Privilege Cloud',
  'A mix of both',
  'Nothing deployed yet',
] as const;

export const REASONS = [
  'An audit or compliance deadline',
  'An upgrade or migration',
  'A project that has stalled',
  'A general health check',
] as const;

export const ASSESSMENT_FAQ: readonly Point[] = [
  {
    title: 'Is it really free?',
    text: 'Yes. The assessment costs nothing and does not commit you to further work.',
  },
  {
    title: 'Do you need access to our systems?',
    text: '[[Explain whether it is interview-based, read-only access, or both]]',
  },
  {
    title: 'Who from our side should join?',
    text: 'Someone who runs the platform day to day, and someone responsible for security or audit.',
  },
  {
    title: 'We are not sure we use it properly. Is that a problem?',
    text: 'No. That is one of the best reasons to ask.',
  },
  {
    title: 'We use self-hosted. Can you still help?',
    text: 'Yes. We work with self-hosted and Privilege Cloud, and with organisations moving between them.',
  },
  {
    title: 'Will you try to sell us licences?',
    text: '[[Confirm: do you resell licences, or only provide services?]]',
  },
];
