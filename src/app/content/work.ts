import { IconName } from '../ui/icons';
import { SceneName } from '../ui/scene';

export interface Client {
  readonly name: string;
  /** The country, or the name in full. */
  readonly detail?: string;
}

export interface ClientGroup {
  readonly title: string;
  readonly scene: SceneName;
  /** Marks the clients of this group on the wall of names. */
  readonly icon: IconName;
  /** Name of the pale colour behind them, from theme.css. */
  readonly wash: 'blue' | 'yellow' | 'green';
  /** What makes privileged access different in this kind of organisation. */
  readonly text: string;
  readonly clients: readonly Client[];
}

export const CLIENT_GROUPS: readonly ClientGroup[] = [
  {
    title: 'Banks and financial services',
    scene: 'bank',
    icon: 'account_balance',
    wash: 'blue',
    text: 'Every change needs approval, evidence and a way back. We plan around change windows, regulators and systems that cannot stop.',
    clients: [
      { name: 'LSEG', detail: 'London Stock Exchange Group' },
      { name: 'Nationwide' },
      { name: 'MUFG' },
      { name: 'Mizuho' },
      { name: 'SMBC Nikko' },
      { name: 'Belfius Bank', detail: 'Belgium' },
      { name: 'Deutsche Kreditbank (DKB)', detail: 'Germany' },
      { name: 'Qatar National Bank (QNB)', detail: 'Qatar' },
    ],
  },
  {
    title: 'Global brands',
    scene: 'globe',
    icon: 'storefront',
    wash: 'yellow',
    text: 'Many sites, many suppliers and a mix of old and new systems. Access has to be protected without slowing down the people who keep it all running.',
    clients: [{ name: 'GSK' }, { name: 'Reckitt' }, { name: 'Sky' }],
  },
  {
    title: 'Consultancies and technology firms',
    scene: 'partners',
    icon: 'shield',
    wash: 'green',
    text: 'Other security firms bring us in as their Idira (CyberArk) specialists. We join the delivery team and work to its methods, under its lead.',
    clients: [
      { name: 'IC-Consult', detail: 'UK and Germany' },
      { name: 'ProofID' },
      { name: 'FSP' },
      { name: 'Savanti' },
      { name: 'IBM Security', detail: 'Luxembourg' },
      { name: 'MTI Technology' },
      { name: 'InfoSec K2K' },
      { name: 'Nera', detail: 'Pakistan' },
      { name: 'National Logistic Cell (NLC)', detail: 'Pakistan' },
    ],
  },
];
