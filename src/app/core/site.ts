import { BANKS_PAGE, SERVICE_PAGES } from '../content/service-pages';

/** Company facts used across the site. */
export const SITE = {
  name: 'PRiVENT',
  origin: 'https://privent.co.uk',
  email: 'info@privent.co.uk',
  phone: '+44 7889 476342',
  phoneHref: 'tel:+447889476342',
  /** Opens a WhatsApp chat with the phone number above. */
  whatsApp: 'https://wa.me/447889476342',
  linkedIn: 'https://www.linkedin.com/company/priventid/',
  address: 'PRiVENT Ltd, Milton Keynes, MK14 6GP',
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

export const FOOTER_NAV: readonly { readonly title: string; readonly items: readonly NavItem[] }[] =
  [
    {
      title: 'What we do',
      items: [...SERVICE_PAGES, BANKS_PAGE].map(({ name, path }) => ({ label: name, path })),
    },
    {
      title: 'Who we are',
      items: [
        { label: 'Our work', path: '/work' },
        { label: 'How we work', path: '/how-we-work' },
        { label: 'Team', path: '/team' },
        { label: 'Our app', path: '/client-check' },
      ],
    },
    {
      title: 'Where to start',
      items: [
        { label: 'Book an assessment', path: '/assessment' },
        { label: 'Take the self-check', path: '/self-check' },
        { label: 'Read the blog', path: '/blog' },
        { label: 'Health check checklist', path: '/cyberark-health-check-checklist' },
        { label: 'Sample report', path: '/sample-report' },
        { label: 'Check your version', path: '/services/cyberark-upgrades', fragment: 'exhibit' },
      ],
    },
  ];
