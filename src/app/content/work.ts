import { SceneName } from '../ui/scene';

/**
 * Work we are asked to do. These describe the kind of work, not one client. When a client agrees to
 * share its story, fill in `result`, and `quote` when there is one, and the page shows them.
 */
export interface Project {
  readonly slug: string;
  /** The kind of organisation. */
  readonly client: string;
  readonly title: string;
  readonly scene: SceneName;
  readonly problem: string;
  /** What we do, in order. */
  readonly steps: readonly string[];
  /** What stays with the client. */
  readonly keeps: readonly string[];
  /** What changed for the client. Only a confirmed fact, in the words the client approved. */
  readonly result?: string;
  readonly quote?: { readonly text: string; readonly by: string };
}

/** The first one is open when the page opens. */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'cannot-stop',
    client: 'Banks and financial services',
    title: 'Change a platform that cannot stop',
    scene: 'bank',
    problem: 'Every change needs approval, evidence and a way back.',
    steps: [
      'Rehearse it first, away from the real one',
      'Work inside your change windows',
      'Test the way back before it is needed',
    ],
    keeps: ['The approvals', 'The test records', 'The evidence for your auditor'],
  },
  {
    slug: 'many-sites',
    client: 'Global brands',
    title: 'One way in, for many sites and suppliers',
    scene: 'globe',
    problem: 'Old and new systems, everywhere, and people who cannot wait.',
    steps: [
      'Find who needs access to what',
      'Bring in one group at a time',
      'Make the safe way the quick way',
    ],
    keeps: ['An owner for every account', 'One route for every supplier', 'Runbooks for each team'],
  },
  {
    slug: 'specialists',
    client: 'Consultancies and technology firms',
    title: 'The specialists inside your delivery team',
    scene: 'partners',
    problem: 'The project is yours. The Idira (CyberArk) part needs an expert.',
    steps: ['Join your team', 'Work to your methods, under your lead', 'Take the hard parts'],
    keeps: ['The client relationship', 'The design and its reasons', 'Everything we built'],
  },
  {
    slug: 'second-opinion',
    client: 'Any organisation',
    title: 'A second opinion on your programme',
    scene: 'evidence',
    problem: 'It is running, but is it on the right track?',
    steps: [
      'Review the platform you have',
      'Talk to the people who use it',
      'Plan what comes next, in order',
    ],
    keeps: ['Findings, worst first', 'A plan you can defend', 'A clear next step'],
  },
];

export interface Client {
  readonly name: string;
  /** The country, or the name in full. */
  readonly detail?: string;
}

export interface ClientGroup {
  readonly title: string;
  readonly clients: readonly Client[];
}

export const CLIENT_GROUPS: readonly ClientGroup[] = [
  {
    title: 'Banks and financial services',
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
    clients: [{ name: 'GSK' }, { name: 'Reckitt' }, { name: 'Sky' }],
  },
  {
    title: 'Consultancies and technology firms',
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
