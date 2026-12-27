import { IconName } from '../ui/icons';
import { Point } from './point';

/** Common reasons for calling in a specialist: the problem and our answer, each at one glance. */
export const COMMON_PROBLEMS: readonly (Point & {
  /** Slug of the service that answers it. */
  readonly service: string;
})[] = [
  {
    title: 'The experts have left',
    text: 'We learn it and write it down',
    service: 'cyberark-health-check',
  },
  {
    title: 'Accounts outside the vault',
    text: 'We find them and bring them in',
    service: 'cyberark-implementation',
  },
  {
    title: 'Password changes failing',
    text: 'We find the cause and fix it',
    service: 'cpm-plugins-psm-connectors',
  },
  {
    title: 'Admins going around it',
    text: 'We make the safe way the quick way',
    service: 'cyberark-managed-service',
  },
  {
    title: 'Versions behind',
    text: 'We upgrade, with a tested way back',
    service: 'cyberark-upgrades',
  },
  {
    title: 'Auditors are coming',
    text: 'We get your evidence ready',
    service: 'cyberark-audit-remediation',
  },
];

/** Something that happens on many platforms: how it goes wrong, and what we would change. */
export interface Situation {
  readonly slug: 'leaver' | 'server' | 'shared' | 'emergency';
  readonly title: string;
  readonly wrong: string;
  readonly fixed: string;
}

/** Everyday situations that a platform can hide. They are examples, not stories about a client. */
export const SITUATIONS: readonly Situation[] = [
  {
    slug: 'leaver',
    title: 'Someone left last month. Their login still works.',
    wrong: 'Late at night it is used again. Nobody is watching.',
    fixed: 'Access closes the day they leave, and nobody has to remember it.',
  },
  {
    slug: 'server',
    title: 'One server stopped. Nobody was told.',
    wrong: 'Passwords quietly stop changing on everything behind it.',
    fixed: 'A second server takes over, and your team gets an alert.',
  },
  {
    slug: 'shared',
    title: 'The whole team shares one admin login.',
    wrong: 'Something was deleted. The log cannot say by whom.',
    fixed: 'Everyone signs in as themselves, so every action has a name against it.',
  },
  {
    slug: 'emergency',
    title: 'The emergency login has never been tried.',
    wrong: 'The platform is down, and the sealed password is an old one.',
    fixed: 'It is tested on a fixed date, by two people, and it works.',
  },
];

/** What a client keeps at the end of an engagement. */
export const HANDOVER_PACK: readonly Point[] = [
  {
    title: 'Approved design',
    text: 'What was built, and why it was built that way',
    icon: 'description',
  },
  {
    title: 'Test records',
    text: 'What was checked before go-live, and the result',
    icon: 'task_alt',
  },
  { title: 'Runbooks', text: 'How your team runs it from here, step by step', icon: 'menu_book' },
  { title: 'Audit evidence', text: 'Who approved each change, and when', icon: 'fact_check' },
];

export interface MapItem {
  readonly label: string;
  readonly icon: IconName;
}

/** The three parts of the platform map on the home page. */
export const PLATFORM_MAP: {
  readonly people: readonly MapItem[];
  readonly platform: readonly MapItem[];
  readonly systems: readonly MapItem[];
} = {
  people: [
    { label: 'Admins', icon: 'person' },
    { label: 'Suppliers', icon: 'storefront' },
    { label: 'Apps and AI agents', icon: 'smart_toy' },
  ],
  platform: [
    { label: 'Sessions isolated and recorded', icon: 'desktop_windows' },
    { label: 'Credentials held in the vault', icon: 'lock' },
    { label: 'Passwords rotated', icon: 'autorenew' },
  ],
  systems: [
    { label: 'Servers', icon: 'dns' },
    { label: 'Databases', icon: 'database' },
    { label: 'Cloud', icon: 'cloud' },
    { label: 'Network devices', icon: 'router' },
  ],
};
