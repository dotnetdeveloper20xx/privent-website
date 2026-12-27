import { IconName } from '../ui/icons';
import { Severity } from './how-we-work';
import { Point } from './point';

/** The figures below are example data for a made-up client. Never replace it with real data. */
export const EXAMPLE_NOTE = 'Example data. Northwind Finance is a made-up client.';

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

/** A picture of the app, from a recording with the made-up client. */
export interface AppScreen {
  readonly title: string;
  readonly icon: IconName;
  readonly image: string;
  /** Says what the picture shows, for people who cannot see it. */
  readonly alt: string;
}

/** All pictures are 1600 by 1067 pixels. */
export const APP_SCREENS: readonly AppScreen[] = [
  {
    title: 'What to fix first',
    icon: 'task_alt',
    image: 'images/app-findings.webp',
    alt: 'The Findings screen: 17 critical and 972 high findings, charts by severity and by area, and a list of what to fix first.',
  },
  {
    title: 'Accounts under control',
    icon: 'lock',
    image: 'images/app-accounts.webp',
    alt: 'The Accounts screen: 75% of 1,956 accounts are under control, with charts of where the accounts stand and of password age.',
  },
  {
    title: 'Who can still sign in',
    icon: 'person',
    image: 'images/app-users.webp',
    alt: 'The Users screen: 25 people can still sign in after 90 days without use, with logins by group and the date of the last sign-in.',
  },
  {
    title: 'Servers and versions',
    icon: 'dns',
    image: 'images/app-health.webp',
    alt: 'The System health screen: 11 of 19 connector servers are healthy, 4 components are out of support, and 1,090 accounts depend on one server.',
  },
  {
    title: 'Licences you could free',
    icon: 'storefront',
    image: 'images/app-licences.webp',
    alt: 'The Licences screen: 348 of 450 licences are in use and about 40 could be freed, shown by type.',
  },
  {
    title: 'Reports',
    icon: 'description',
    image: 'images/app-reports.webp',
    alt: 'The list of reports for system health: summary, cloud services, support countdown, what breaks if this fails, environment map, action plan, and coverage and limits.',
  },
];

/** What a client cares about before anybody runs a tool. Only what PRiVENT has confirmed. */
export const TOOL_PROMISES: readonly Point[] = [
  { title: 'Safe', text: 'It only reads. It never changes a setting.', icon: 'shield' },
  { title: 'Secure', text: 'It never retrieves a password.', icon: 'lock' },
  {
    title: 'Compliant',
    text: 'Clear reports to support your next audit.',
    icon: 'fact_check',
  },
];
