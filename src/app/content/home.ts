import { IconName } from '../ui/icons';
import { Point } from './point';

/** Common reasons for calling in a specialist, put in the words of the person who has the problem. */
export const COMMON_PROBLEMS: readonly (Point & {
  /** Slug of the service that answers it. */
  readonly service: string;
})[] = [
  {
    title: 'The people who built it have left.',
    text: 'We work out how it was put together, write it down and make safe what is not.',
    service: 'cyberark-health-check',
  },
  {
    title: 'Half our privileged accounts are still outside the vault.',
    text: 'We find them, rank them by risk and bring them in, a manageable group at a time.',
    service: 'cyberark-implementation',
  },
  {
    title: 'Password changes keep failing, and nobody knows why.',
    text: 'We trace each failure to its cause: a setting, a permission, or a system that needs its own plugin.',
    service: 'cpm-plugins-psm-connectors',
  },
  {
    title: 'Our admins have found ways around it.',
    text: 'We make the secure route the quick one, so there is no reason to avoid it.',
    service: 'cyberark-managed-service',
  },
  {
    title: 'We are several versions behind and afraid to touch it.',
    text: 'We rehearse the upgrade first and keep a tested way back.',
    service: 'cyberark-upgrades',
  },
  {
    title: 'The auditors are coming.',
    text: 'We close the findings with you and have the evidence ready before they ask.',
    service: 'cyberark-audit-remediation',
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
