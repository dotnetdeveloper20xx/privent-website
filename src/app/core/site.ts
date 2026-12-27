/** Company facts used across the site. */
export const SITE = {
  name: 'PRiVENT',
  origin: 'https://privent.co.uk',
  email: 'info@privent.co.uk',
  /** Opens a WhatsApp chat. The number itself is not shown on the website. */
  whatsApp: 'https://wa.me/447889476342',
  linkedIn: 'https://www.linkedin.com/company/priventid/',
  address: 'PRiVENT Ltd, Milton Keynes and London',
} as const;

export interface NavItem {
  readonly label: string;
  readonly path: string;
  /** Part of the page to go to. */
  readonly fragment?: string;
}

export const MAIN_NAV: readonly NavItem[] = [
  { label: 'Services', path: '/services' },
  { label: 'Our work', path: '/work' },
  { label: 'How we work', path: '/how-we-work' },
  { label: 'Team', path: '/team' },
  { label: 'Our app', path: '/client-check' },
  { label: 'Blog', path: '/blog' },
];

export interface NavGroup {
  readonly title: string;
  readonly items: readonly NavItem[];
}

export const FOOTER_NAV: readonly NavGroup[] = [
  { title: 'PRiVENT', items: MAIN_NAV },
  {
    title: 'Free to use',
    items: [
      { label: 'Health check tool', path: '/cyberark-health-check-checklist' },
      { label: 'Six quick questions', path: '/self-check' },
      { label: 'Check your version', path: '/services/cyberark-upgrades', fragment: 'exhibit' },
      { label: 'For regulated organisations', path: '/cyberark-for-banks' },
    ],
  },
];
