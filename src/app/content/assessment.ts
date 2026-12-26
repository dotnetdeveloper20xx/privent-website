import { Point } from './point';

export const ASSESSMENT_SCOPE: readonly Point[] = [
  {
    title: 'Platform health',
    text: 'Version, configuration, performance and resilience',
    icon: 'troubleshoot',
  },
  {
    title: 'Coverage',
    text: 'Which privileged accounts are protected and which are not',
    icon: 'shield',
  },
  {
    title: 'Everyday use',
    text: 'Onboarding, rotation, sessions and how teams work around them',
    icon: 'autorenew',
  },
  { title: 'Audit readiness', text: 'Whether you could show evidence today', icon: 'fact_check' },
];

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
    title: 'What does it cost?',
    text: 'An initial assessment carries no charge. If you need a deeper review, we agree the scope and the price with you before any work starts.',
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
];
