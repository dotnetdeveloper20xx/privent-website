import { Point } from './point';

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
  readonly clients: readonly string[];
}

export const CLIENT_GROUPS: readonly ClientGroup[] = [
  {
    title: 'Banks and financial services',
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
  },
  { title: 'Global brands', clients: ['GSK', 'Reckitt', 'Sky'] },
  {
    title: 'Consultancies and technology firms',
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

export const SECTORS: readonly Point[] = [
  {
    title: 'Banking and capital markets',
    text: 'Heavily audited estates where every change needs approval and evidence. We plan around change windows and regulators.',
  },
  {
    title: 'Pharmaceuticals and consumer goods',
    text: 'Global operations with many sites, suppliers and older systems that still need protected access.',
  },
  {
    title: 'Media and telecoms',
    text: 'Large, fast-moving infrastructure where access controls must not slow engineers down.',
  },
  {
    title: 'Consultancies and integrators',
    text: 'We join your delivery team as the CyberArk specialists, working to your methods and under your lead.',
  },
];

export interface ProjectStory {
  readonly title: string;
  readonly client: string;
  readonly parts: readonly Point[];
}

export const PROJECT_STORIES: readonly ProjectStory[] = [
  {
    title: 'An upgrade or migration',
    client: '[[Client name, or sector only]]',
    parts: [
      { title: 'The problem', text: '[[What was at risk or out of date]]' },
      { title: 'What we did', text: '[[Scope, approach and how long it took]]' },
      { title: 'The result', text: '[[A figure if you have one]]' },
    ],
  },
  {
    title: 'A rescue or audit finding',
    client: '[[Client name, or sector only]]',
    parts: [
      { title: 'The problem', text: '[[What the audit or incident showed]]' },
      { title: 'What we did', text: '[[How the team put it right]]' },
      { title: 'The result', text: '[[Findings closed, accounts brought under control]]' },
    ],
  },
  {
    title: 'A difficult integration',
    client: '[[Client name, or sector only]]',
    parts: [
      { title: 'The problem', text: '[[The system that had no standard connector]]' },
      { title: 'What we did', text: '[[The plugin or connection built]]' },
      { title: 'The result', text: '[[What the client can do now]]' },
    ],
  },
];
