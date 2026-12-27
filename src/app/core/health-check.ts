import {
  Check,
  CheckAnswer,
  CheckArea,
  checklistFor,
  FIX_ORDER,
  Platform,
  PLATFORMS,
} from '../content/checklist';

/** What somebody filled in. Checks are known by their titles. */
export interface HealthCheck {
  readonly platform: Platform;
  readonly answers: Readonly<Record<string, CheckAnswer>>;
  /** Titles of the areas that they do not use. */
  readonly unused: readonly string[];
}

export interface AreaResult {
  readonly title: string;
  readonly unused: boolean;
  readonly total: number;
  readonly yes: number;
  readonly no: number;
  readonly unsure: number;
}

export interface FixGroup {
  readonly title: string;
  readonly fix: readonly Check[];
  readonly findOut: readonly Check[];
}

export interface HealthCheckResult {
  readonly platform: string;
  readonly areas: readonly AreaResult[];
  /** What to do, most urgent first. */
  readonly groups: readonly FixGroup[];
  readonly answered: number;
  readonly total: number;
  readonly yes: number;
  readonly no: number;
  readonly unsure: number;
}

export function resultOf({ platform, answers, unused }: HealthCheck): HealthCheckResult {
  const all = checklistFor(platform);
  const used = all.filter(({ title }) => !unused.includes(title));
  const checks = used.flatMap((area) => area.checks);
  const areas = all.map((area) => ({
    title: area.title,
    unused: unused.includes(area.title),
    total: area.checks.length,
    ...countAnswers(area, answers),
  }));
  const inUse = areas.filter((area) => !area.unused);
  const sum = (key: 'yes' | 'no' | 'unsure') => inUse.reduce((total, area) => total + area[key], 0);
  const [yes, no, unsure] = [sum('yes'), sum('no'), sum('unsure')];

  return {
    platform: PLATFORMS.find(({ value }) => value === platform)?.label ?? platform,
    areas,
    groups: FIX_ORDER.map((title, index) => {
      const ranked = checks.filter(({ rank }) => rank === index + 1);
      return {
        title,
        fix: ranked.filter((check) => answers[check.title] === 'No'),
        findOut: ranked.filter((check) => answers[check.title] === 'Not sure'),
      };
    }).filter(({ fix, findOut }) => fix.length + findOut.length > 0),
    answered: yes + no + unsure,
    total: checks.length,
    yes,
    no,
    unsure,
  };
}

/** The result as plain text, for an email. */
export function resultText(result: HealthCheckResult): string {
  return [
    `Platform: ${result.platform}`,
    `Answered: ${result.answered} of ${result.total} (${result.yes} yes, ${result.no} no, ${result.unsure} not sure)`,
    ...result.groups.flatMap(({ title, fix, findOut }) => [
      '',
      title.toUpperCase(),
      ...fix.map((check) => `- Not yet: ${check.title}`),
      ...findOut.map((check) => `- Not sure: ${check.title}`),
    ]),
  ].join('\n');
}

function countAnswers({ checks }: CheckArea, answers: HealthCheck['answers']) {
  const count = (answer: CheckAnswer) =>
    checks.filter(({ title }) => answers[title] === answer).length;
  return { yes: count('Yes'), no: count('No'), unsure: count('Not sure') };
}
