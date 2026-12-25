import { Point } from './point';

export const KEY_FIGURES: readonly { readonly value: string; readonly label: string }[] = [
  { value: '8+ years', label: 'of cybersecurity expertise' },
  { value: '8', label: 'banks and financial institutions' },
  { value: '6', label: 'CyberArk certifications' },
  { value: '6', label: 'countries with clients' },
];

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

export const CLIENT_QUOTE = {
  quote: '[[A client quote about working with the team]]',
  source: '[[Name, role and organisation, or sector only]]',
} as const;
