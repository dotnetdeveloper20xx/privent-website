/** Company facts used across the site. */
export const SITE = {
  name: 'PRiVENT',
  /** How to say the name. Shown beside it in the top bar. */
  spoken: 'pre-vent',
  origin: 'https://privent.co.uk',
  email: 'info@privent.co.uk',
  /** For WhatsApp and calls. Shown when a visitor chooses WhatsApp. */
  phone: '+44 7889 476342',
  linkedIn: 'https://www.linkedin.com/company/priventid/',
  address: 'PRiVENT Ltd, UK',
} as const;

export interface NavItem {
  readonly label: string;
  readonly path: string;
  /** Part of the page to go to. */
  readonly fragment?: string;
}

const HEALTH_CHECK = '/cyberark-health-check-checklist';

const PAGES: readonly NavItem[] = [
  { label: 'Services', path: '/services' },
  { label: 'Our work', path: '/work' },
  { label: 'How we work', path: '/how-we-work' },
  { label: 'Team', path: '/team' },
  { label: 'Blog', path: '/blog' },
];

export const MAIN_NAV: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  ...PAGES,
  { label: 'Health check', path: HEALTH_CHECK },
];

export interface NavGroup {
  readonly title: string;
  readonly items: readonly NavItem[];
}

export const FOOTER_NAV: readonly NavGroup[] = [
  { title: 'PRiVENT', items: PAGES },
  {
    title: 'Tools and guides',
    items: [
      { label: 'Health check tool', path: HEALTH_CHECK },
      { label: 'Six quick questions', path: '/self-check' },
      { label: 'Check your version', path: '/services/cyberark-upgrades', fragment: 'exhibit' },
      { label: 'For regulated organisations', path: '/cyberark-for-banks' },
    ],
  },
];
