/** Dates of a self-hosted version. Each is a month (yyyy-mm) and runs to the last day of it. */
export interface PlatformVersion {
  readonly version: string;
  /** End of development: the vendor writes no code fixes after it, not even for paid support. */
  readonly fixes: string;
  /** End of standard support. */
  readonly ends: string;
  /** Last month of paid extended support, where the vendor offers it. */
  readonly extended?: string;
}

/* Compared with the vendor's policy on 25 December 2026. Compare again when a version comes out. */
export const PLATFORM_VERSIONS: readonly PlatformVersion[] = [
  { version: '12.6', fixes: '2025-06', ends: '2025-09', extended: '2027-06' },
  { version: '14.0', fixes: '2027-01', ends: '2027-01', extended: '2029-01' },
  { version: '14.2', fixes: '2027-06', ends: '2027-06', extended: '2029-06' },
  { version: '14.4', fixes: '2025-12', ends: '2026-12' },
  { version: '14.6', fixes: '2028-06', ends: '2028-06', extended: '2030-06' },
  { version: '15.0', fixes: '2026-12', ends: '2027-12' },
  { version: '15.2', fixes: '2029-07', ends: '2029-07', extended: '2031-07' },
];

export const VERSION_POLICY = {
  title: 'The vendor’s end of life policy',
  url: 'https://docs.cyberark.com/end-of-life-policy/latest/en/content/eol-self-hosted-products.htm',
} as const;

const MONTHS =
  'January February March April May June July August September October November December'.split(
    ' ',
  );

/** "2027-01" as "January 2027". */
export function monthName(month: string): string {
  const [year, number] = month.split('-').map(Number);
  return `${MONTHS[number - 1]} ${year}`;
}

/** Months from today until the month in which support ends. Negative once it has passed. */
export function monthsLeft(month: string, today: Date): number {
  const [year, number] = month.split('-').map(Number);
  return (year - today.getFullYear()) * 12 + (number - 1 - today.getMonth());
}

/** "this month", "next month" or "in 6 months". */
function inMonths(count: number): string {
  return count === 0 ? 'this month' : count === 1 ? 'next month' : `in ${count} months`;
}

export type SupportState = 'ended' | 'unfixed' | 'soon' | 'supported' | 'unknown';

export interface VersionAdvice {
  readonly state: SupportState;
  readonly headline: string;
  readonly text: string;
  readonly steps: readonly string[];
}

export const OTHER_VERSIONS = {
  older: '12.2 or older',
  thirteen: '13.x',
  cloud: 'Privilege Cloud',
  unsure: 'Not sure',
} as const;

export const VERSION_CHOICES: readonly string[] = [
  OTHER_VERSIONS.older,
  '12.6',
  OTHER_VERSIONS.thirteen,
  ...PLATFORM_VERSIONS.slice(1).map(({ version }) => version),
  OTHER_VERSIONS.cloud,
  OTHER_VERSIONS.unsure,
];

const REHEARSE =
  'Restore a backup somewhere safe and rehearse the upgrade there, with your own plugins.';
const ROUTE =
  'Confirm the supported route for your exact versions and operating systems. It may need a step in between.';

/** What support looks like for a version today, and what to do next. */
export function versionAdvice(choice: string, today: Date): VersionAdvice {
  if (choice === OTHER_VERSIONS.unsure) {
    return {
      state: 'unknown',
      headline: 'Finding out is the first job',
      text: 'It is common for one platform to run several versions at once.',
      steps: [
        'Ask your administrator to list every component: Vault, recovery Vault, PVWA, CPM, PSM and credential providers.',
        'Write down the version, the server and its operating system for each one.',
        'Come back with the oldest version on the list. That one sets your timetable.',
      ],
    };
  }
  if (choice === OTHER_VERSIONS.cloud) {
    return {
      state: 'supported',
      headline: 'The vendor upgrades the vault for you',
      text: 'The connector servers on your side are still yours to keep up to date.',
      steps: [
        'List every connector server with its component versions and operating system.',
        'Look for upgrades that failed or never finished.',
        'Check that losing one connector server would not stop password changes or sessions.',
      ],
    };
  }

  const known = PLATFORM_VERSIONS.find(({ version }) => version === choice);
  const targets = [...PLATFORM_VERSIONS]
    .sort((a, b) => b.ends.localeCompare(a.ends))
    .slice(0, 2)
    .map(({ version }) => version)
    .join(' and ');
  const aim = `Choose a target that gives you time. ${targets} have the most support left.`;

  if (!known) {
    return {
      state: 'ended',
      headline: `Support for ${choice} has ended`,
      text: 'You should not expect security fixes for it, and an auditor is likely to raise it.',
      steps: ['Record it as an open risk, with an owner and a date.', ROUTE, aim, REHEARSE],
    };
  }

  const left = monthsLeft(known.ends, today);
  const fixesLeft = monthsLeft(known.fixes, today);
  const extension =
    known.extended && monthsLeft(known.extended, today) >= 0 ? known.extended : undefined;
  const extensionText = extension
    ? ` Paid extended support is offered until ${monthName(extension)}, but it brings no new fixes.`
    : '';

  if (left < 0) {
    return {
      state: 'ended',
      headline: `Standard support for ${choice} ended in ${monthName(known.ends)}`,
      text: extension
        ? `The vendor stopped writing security fixes in ${monthName(known.fixes)}. Paid extended support is offered until ${monthName(extension)}, but it brings no new fixes. Without it, you are running unsupported.`
        : 'You should not expect security fixes for it, and an auditor is likely to raise it.',
      steps: [
        extension
          ? 'Find out today whether you have paid for extended support.'
          : 'Record it as an open risk, with an owner and a date.',
        ROUTE,
        aim,
        REHEARSE,
      ],
    };
  }
  // Fixes can stop long before support does, and that is the date that matters.
  if (known.fixes < known.ends && fixesLeft <= 12) {
    const stopped = fixesLeft < 0;
    return {
      state: stopped ? 'unfixed' : 'soon',
      headline: stopped
        ? `Security fixes for ${choice} stopped in ${monthName(known.fixes)}`
        : `Security fixes for ${choice} stop ${inMonths(fixesLeft)}`,
      text: `Support runs to ${monthName(known.ends)}, but only for questions and for fixes that already exist. The next security hole will not be closed in this version.`,
      steps: ['Plan by the date the fixes stop, not the date support ends.', ROUTE, aim, REHEARSE],
    };
  }
  if (left <= 12) {
    return {
      state: 'soon',
      headline: `Support for ${choice} ends ${inMonths(left)}`,
      text: `Standard support and security fixes run to ${monthName(known.ends)}.${extensionText}`,
      steps: [
        extension
          ? 'Decide between paying for the extension and upgrading. Compare the cost of both.'
          : 'Start planning now. We know of no paid extension for this version.',
        ROUTE,
        aim,
        REHEARSE,
      ],
    };
  }
  return {
    state: 'supported',
    headline: `${choice} is supported until ${monthName(known.ends)}`,
    text: `${known.fixes === known.ends ? 'Security fixes run to the same date' : `Security fixes stop in ${monthName(known.fixes)}`}, so you have time to plan the next upgrade properly.${extensionText}`,
    steps: [
      'Stay on the latest patch for your version.',
      'Check that every component is on the same version, including the recovery site.',
      'Put the next upgrade in the budget a year before support ends.',
    ],
  };
}
