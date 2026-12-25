/** Company facts used across the site. */
export const SITE = {
  name: 'PRiVENT',
  origin: 'https://privent.co.uk',
  email: 'info@privent.co.uk',
  phone: '+44 7889 476342',
  phoneHref: 'tel:+447889476342',
  address: 'PRiVENT Ltd, Milton Keynes, MK14 6GP',
  youtube: 'https://www.youtube.com/@PRiVENT_PAMExperts/shorts',
} as const;

export interface NavItem {
  readonly label: string;
  readonly path: string;
}

export const MAIN_NAV: readonly NavItem[] = [
  { label: 'Services', path: '/services' },
  { label: 'Our work', path: '/work' },
  { label: 'How we work', path: '/how-we-work' },
  { label: 'Team', path: '/team' },
  { label: 'Our app', path: '/client-check' },
  { label: 'Blog', path: '/blog' },
];

export const FOOTER_NAV: readonly NavItem[] = [
  ...MAIN_NAV,
  { label: 'Self-check', path: '/self-check' },
  { label: 'Free assessment', path: '/assessment' },
];
