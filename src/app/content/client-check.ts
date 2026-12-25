import { Point } from './point';

import { Severity } from './how-we-work';

/** Everything on this page is example data for a made-up client. Never replace it with real data. */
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

export const LOOKS_AT: readonly Point[] = [
  {
    title: 'Accounts and passwords',
    text: 'Which accounts are under control, which passwords are overdue and which changes keep failing.',
    icon: 'key',
  },
  {
    title: 'Safes and people',
    text: 'Who can retrieve what, which Safes have no clear owner and who still has access but should not.',
    icon: 'group',
  },
  {
    title: 'Servers and versions',
    text: 'Which connector servers are unhealthy, what depends on them and when support ends.',
    icon: 'dns',
  },
];

export const REVIEW_STEPS: readonly Point[] = [
  { title: 'Sign in', text: 'with a service user that your team controls' },
  { title: 'Plan', text: 'which areas to read' },
  { title: 'Read', text: 'the setup, without changing it' },
  { title: 'Check', text: 'it against good practice and your own policy' },
  { title: 'Export', text: 'the findings, reports and action plan' },
];

export const SAFETY: readonly string[] = [
  'It never creates, changes or deletes anything.',
  'It never retrieves a password.',
  'The sign-in secret stays in memory and is removed when the run ends.',
  'If something could not be read, the report says so.',
];

export const AVAILABILITY: readonly string[] = [
  '[[Used by us during the free assessment, included with our services, or sold separately]]',
  '[[Which parts are ready for clients today]]',
  '[[Who developed the app, if you want to say]]',
];
