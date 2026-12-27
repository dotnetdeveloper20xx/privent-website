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

/** Several answers can be ticked. */
export interface Choices {
  /** Name of the answer in the request we receive. */
  readonly title: string;
  /** The most usual first. Only the first six are shown until the visitor asks for more. */
  readonly options: readonly string[];
}

export interface AssessmentStep {
  readonly title: string;
  /** Without one, the step shows the lists below. */
  readonly question?: Choices;
}

/**
 * One question at a time, the easiest first. Every question can be left open. Only the contact
 * details, in the last step, are needed.
 */
export const ASSESSMENT_STEPS: readonly AssessmentStep[] = [
  {
    title: 'What brings you here?',
    question: {
      title: 'What is prompting this',
      options: [
        'A general health check',
        'An audit or a deadline',
        'An upgrade',
        'A move to the cloud',
        'A new implementation',
        'A project that has stalled',
        'An incident or a near miss',
        'The expert has left',
        'A renewal is coming',
      ],
    },
  },
  {
    title: 'Which products do you use?',
    question: {
      title: 'Products in use',
      options: [
        'Self-hosted PAM',
        'Privilege Cloud',
        'Nothing yet',
        'Endpoint Privilege Manager',
        'Secrets Management',
        'Secure Infrastructure Access',
        'Workforce or Identity',
        'Another PAM product',
      ],
    },
  },
  {
    title: 'Does anything not work as it should?',
    question: {
      title: 'What does not work as it should',
      options: [
        'Password changes fail',
        'Sessions are slow or drop',
        'Accounts not onboarded',
        'People go round the platform',
        'Safes without an owner',
        'Not sure',
        'A plugin or connector',
        'Hard to show evidence',
        'Too few trained people',
      ],
    },
  },
  {
    title: 'What should it protect?',
    question: {
      title: 'What it protects, or should protect',
      options: [
        'Windows servers',
        'Linux and Unix',
        'Databases',
        'Network devices',
        'Cloud accounts',
        'Mainframe or AS400',
        'Applications and scripts',
        'AI agents',
      ],
    },
  },
  {
    title: 'Which rules do you answer to?',
    question: {
      title: 'Rules you answer to',
      options: [
        'ISO 27001',
        'DORA',
        'NIS2',
        'PCI DSS',
        'SOX',
        'Cyber Essentials',
        'Our own policy',
        'Something else',
      ],
    },
  },
  { title: 'How big is it, and how soon?' },
];

/** One answer each, chosen from a list. Shown in the step about size. */
export const ASSESSMENT_LISTS = {
  version: {
    title: 'Self-hosted version',
    options: ['12 or older', '14.0', '14.2', '14.4', '14.6', '15.0', '15.2', 'Not sure'],
  },
  accounts: {
    title: 'Privileged accounts',
    options: ['Under 500', '500 to 2,000', '2,000 to 10,000', 'Over 10,000', 'Not sure'],
  },
  team: {
    title: 'Size of your PAM team',
    options: ['Nobody yet', 'One', 'Two to five', 'More than five', 'A supplier'],
  },
  timing: {
    title: 'When to start',
    options: ['As soon as possible', 'Within three months', 'Later than that', 'Just looking'],
  },
} as const satisfies Readonly<Record<string, Choices>>;

export interface Question {
  readonly question: string;
  /** Readable at one glance. */
  readonly answer: string;
  readonly more: string;
}

export const ASSESSMENT_FAQ: readonly Question[] = [
  {
    question: 'What does it cost?',
    answer: 'The first assessment is free.',
    more: 'If you need a deeper review, we agree the scope and the price with you before any work starts.',
  },
  {
    question: 'What do we get?',
    answer: 'A clear list of what to fix first.',
    more: 'Each finding says how serious it is, what to do and by when. A specialist goes through it with you.',
  },
  {
    question: 'Who should join?',
    answer: 'Two people are enough.',
    more: 'Someone who runs the platform day to day, and someone responsible for security or audit.',
  },
  {
    question: 'We run it ourselves. Can you help?',
    answer: 'Yes. Self-hosted, cloud or both.',
    more: 'We also work with organisations that are moving from one to the other.',
  },
  {
    question: 'What if we do not use it properly?',
    answer: 'Good. That is why you ask.',
    more: 'You are not marked. We look at what gets in the way, and make the safe way easier.',
  },
];
