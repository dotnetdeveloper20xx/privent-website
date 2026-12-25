import { IconName } from '../ui/icons';
import { Point } from './point';

export const COMMON_PROBLEMS: readonly Point[] = [
  {
    title: 'We inherited it and nobody knows how it was set up',
    text: 'We document what is there, explain it to your team and fix what is unsafe.',
  },
  {
    title: 'Half our privileged accounts are still outside it',
    text: 'We find the gaps, rank them by risk and onboard them in manageable waves.',
  },
  {
    title: 'Password rotation keeps failing',
    text: 'We trace the cause, whether it is a platform setting, a permission or a system that needs its own plugin.',
  },
  {
    title: 'Our admins work around it',
    text: 'We look at why. Usually the secure route is slower than it needs to be, and that can be fixed.',
  },
  {
    title: 'We are several versions behind',
    text: 'We plan and rehearse the upgrade, with a tested way back.',
  },
  {
    title: 'The auditors are coming',
    text: 'We help you close findings and gather evidence before you are asked for it.',
  },
];

/** What a client keeps at the end of an engagement. */
export const HANDOVER_PACK: readonly Point[] = [
  { title: 'Approved design', text: 'What was built, and why', icon: 'description' },
  { title: 'Test records', text: 'What was checked before go-live', icon: 'task_alt' },
  { title: 'Runbooks', text: 'How your team runs it from here', icon: 'menu_book' },
  { title: 'Audit evidence', text: 'Who approved each change', icon: 'fact_check' },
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
