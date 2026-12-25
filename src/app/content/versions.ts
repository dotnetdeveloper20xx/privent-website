/** Support dates of the self-hosted platform, as the month in which support ends (yyyy-mm). */
export interface PlatformVersion {
  readonly version: string;
  readonly ends: string;
  /** Last month of paid extended support, where the vendor offers it. */
  readonly extended?: string;
}

/*
 * Last reviewed in December 2026 from published sources other than the vendor's own policy, which
 * must be checked before the site goes live. Two rows still rest on one source: the paid
 * extension of 14.0 and of 14.2.
 */
export const PLATFORM_VERSIONS: readonly PlatformVersion[] = [
  { version: '12.6', ends: '2025-09', extended: '2027-06' },
  { version: '14.0', ends: '2027-01', extended: '2029-01' },
  { version: '14.2', ends: '2027-06', extended: '2029-06' },
  { version: '14.4', ends: '2026-12' },
  { version: '14.6', ends: '2028-06', extended: '2030-06' },
  { version: '15.0', ends: '2027-12' },
  { version: '15.2', ends: '2029-07', extended: '2031-07' },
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

export type SupportState = 'ended' | 'soon' | 'supported' | 'unknown';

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
  const extension =
    known.extended && monthsLeft(known.extended, today) >= 0 ? known.extended : undefined;
  const extensionText = extension
    ? ` Paid extended support is offered until ${monthName(extension)}.`
    : '';

  if (left < 0) {
    return {
      state: 'ended',
      headline: `Standard support for ${choice} ended in ${monthName(known.ends)}`,
      text: extension
        ? `Paid extended support is offered until ${monthName(extension)}. Without it, you are running unsupported.`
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
  if (left <= 12) {
    const when = left === 0 ? 'this month' : left === 1 ? 'next month' : `in ${left} months`;
    return {
      state: 'soon',
      headline: `Support for ${choice} ends ${when}`,
      text: `Standard support runs to ${monthName(known.ends)}.${extensionText}`,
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
    text: `You have time to plan the next upgrade properly.${extensionText}`,
    steps: [
      'Stay on the latest patch for your version.',
      'Check that every component is on the same version, including the recovery site.',
      'Put the next upgrade in the budget a year before support ends.',
    ],
  };
}
