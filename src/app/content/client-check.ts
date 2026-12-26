import { Point } from './point';

import { Severity } from './how-we-work';

/** The figures below are example data for a made-up client. Never replace it with real data. */
export const EXAMPLE_NOTE = 'Example data. Northwind Finance is a made-up client.';

export interface Stat {
  readonly label: string;
  readonly value: string;
}

export interface Metric {
  readonly title: string;
  readonly value: string;
  readonly text: string;
  readonly details: readonly Stat[];
  /** Share of the whole, shown as a bar. */
  readonly percent?: number;
}

export const ACCOUNTS: Metric = {
  title: 'Accounts',
  value: '75%',
  text: 'of 1,956 accounts are under control. The client expects 90%.',
  percent: 75,
  details: [
    { label: 'Password overdue', value: '359' },
    { label: 'Last action failed', value: '247' },
    { label: 'Discovered but not onboarded', value: '193' },
    { label: 'Automatic management is off', value: '90' },
  ],
};

export const ACCESS_METRICS: readonly Metric[] = [
  ACCOUNTS,
  {
    title: 'Safes',
    value: '27',
    text: 'of 61 Safes are in good shape. 19 need work now.',
    percent: 44,
    details: [
      { label: 'Too many people can retrieve passwords', value: '33' },
      { label: 'No identifiable owner', value: '22' },
      { label: 'No approval on a high-value Safe', value: '14' },
    ],
  },
  {
    title: 'Users',
    value: '25',
    text: 'people can still sign in but have not used the system for 90 days.',
    details: [
      { label: 'No multi-factor authentication', value: '60' },
      { label: 'Past supplier still has access', value: '11' },
      { label: 'Leaver still has access', value: '8' },
    ],
  },
];

export const CONNECTORS: Metric = {
  title: 'Connector servers',
  value: '11',
  text: 'of 19 are healthy.',
  details: [
    { label: 'Problem', value: '5' },
    { label: 'Offline', value: '3' },
  ],
  percent: 58,
};

export const VERSIONS: readonly {
  readonly label: string;
  readonly count: number;
  readonly bad?: boolean;
}[] = [
  { label: 'Supported', count: 34 },
  { label: 'Ends soon', count: 3 },
  { label: 'Out of support', count: 4, bad: true },
  { label: 'Not assessed', count: 12 },
];

export const GOOD_TO_KNOW: readonly string[] = [
  'If one connector server fails, 1,090 accounts stop rotating.',
  'One server runs Windows Server 2012.',
  '8.2% of sessions in the last 30 days ended with a failure.',
];

export interface Finding extends Point {
  readonly severity: Severity;
  readonly due: string;
}

export const FINDINGS: readonly Finding[] = [
  {
    severity: 'critical',
    title: 'Component offline',
    text: 'Restore it, then find the cause.',
    due: 'Within 14 days',
  },
  {
    severity: 'high',
    title: 'Single point of failure',
    text: 'Add a second connector on a different server.',
    due: 'Within 30 days',
  },
  {
    severity: 'high',
    title: 'Leavers can still sign in',
    text: 'Disable them, then link access to the leaver process.',
    due: 'Within 30 days',
  },
  {
    severity: 'high',
    title: 'Failed or stuck upgrade',
    text: 'Review the logs and repeat it in a change window.',
    due: 'Within 30 days',
  },
];

export const REPORTS: readonly Point[] = [
  { title: 'Summary', text: 'The rating, the headlines and all checks' },
  { title: 'Action plan', text: 'What to do first, by date, with who and how much work' },
  { title: 'Support countdown', text: 'What runs out of support, and when' },
  { title: 'What breaks if this fails', text: 'What stops when one server is lost' },
  { title: 'Environment map', text: 'Every place, server and component in one picture' },
  { title: 'Coverage and limits', text: 'What could not be read, and what to say about it' },
];

/** The site shows that we invest in our own tools. It does not sell them. */
export const TOOL_REASONS: readonly Point[] = [
  {
    title: 'Safe to run',
    text: 'It reads and reports. It never changes a setting, and it never retrieves a password.',
    icon: 'verified_user',
  },
  {
    title: 'Made by specialists',
    text: 'We design and build it ourselves, around the questions we ask on every assessment.',
    icon: 'construction',
  },
  {
    title: 'More time on the answers',
    text: 'The tool gathers and checks. Our people spend their time on what it means for you.',
    icon: 'task_alt',
  },
];
