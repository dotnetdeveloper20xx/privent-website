import { SceneName } from '../ui/scene';

/** Shown beside the headline on the home page. */
export const FEATURED_CLIENTS: readonly string[] = [
  'LSEG',
  'Nationwide',
  'MUFG',
  'Mizuho',
  'GSK',
  'Reckitt',
  'Sky',
  'SMBC Nikko',
  'QNB',
  'Belfius',
  'DKB',
];

export interface ClientGroup {
  readonly title: string;
  readonly scene: SceneName;
  /** What makes privileged access different in this kind of organisation. */
  readonly text: string;
  readonly clients: readonly string[];
  /** Page with more about this kind of client. */
  readonly page?: { readonly label: string; readonly path: string };
}

export const CLIENT_GROUPS: readonly ClientGroup[] = [
  {
    title: 'Banks and financial services',
    scene: 'bank',
    text: 'Every change needs approval, evidence and a way back. We plan around change windows, regulators and systems that cannot stop.',
    clients: [
      'LSEG (London Stock Exchange Group)',
      'Nationwide',
      'MUFG',
      'Mizuho',
      'SMBC Nikko',
      'Belfius Bank, Belgium',
      'Deutsche Kreditbank (DKB), Germany',
      'Qatar National Bank (QNB), Qatar',
    ],
    page: { label: 'How we work with banks', path: '/cyberark-for-banks' },
  },
  {
    title: 'Global brands',
    scene: 'globe',
    text: 'Many sites, many suppliers and a mix of old and new systems. Access has to be protected without slowing down the people who keep it all running.',
    clients: ['GSK', 'Reckitt', 'Sky'],
  },
  {
    title: 'Consultancies and technology firms',
    scene: 'partners',
    text: 'Other security firms bring us in as their CyberArk specialists. We join the delivery team and work to its methods, under its lead.',
    clients: [
      'IC-Consult, UK and Germany',
      'ProofID',
      'FSP',
      'Savanti',
      'IBM Security, Luxembourg',
      'MTI Technology',
      'InfoSec K2K',
      'Nera, Pakistan',
      'National Logistic Cell (NLC), Pakistan',
    ],
  },
];
