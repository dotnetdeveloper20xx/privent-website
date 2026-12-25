import { Point } from './point';

export type Answer = 'Yes' | 'No' | 'Not sure';

export const ANSWERS: readonly Answer[] = ['Yes', 'No', 'Not sure'];

export interface Question {
  readonly text: string;
  readonly area: string;
  /** Advice shown when the answer is not "Yes". */
  readonly tip: string;
}

export const QUESTIONS: readonly Question[] = [
  {
    text: 'Do you know which privileged accounts are still outside the platform?',
    area: 'Coverage',
    tip: 'Start with a discovery exercise, then rank what you find by risk.',
  },
  {
    text: 'Do password changes complete without a backlog of failures?',
    area: 'Rotation',
    tip: 'Group the failures by cause. A few root causes often explain most of them.',
  },
  {
    text: 'Have you tested emergency access and recovery in the past year?',
    area: 'Recovery',
    tip: 'Write down the emergency route and rehearse it with the people who would use it.',
  },
  {
    text: 'Do administrators always connect through the platform?',
    area: 'Everyday use',
    tip: 'Ask administrators where the secure route slows them down, then fix that first.',
  },
  {
    text: 'Are you on a version that the vendor still supports?',
    area: 'Version',
    tip: 'Check your version against the vendor’s support dates and plan the upgrade.',
  },
  {
    text: 'Could you show an auditor who approved access to a critical system?',
    area: 'Evidence',
    tip: 'Pick one critical system and try to collect the evidence in an hour.',
  },
];

export const WHY_THESE: readonly Point[] = [
  {
    title: 'They show risk early',
    text: 'Gaps in coverage, recovery and version support cause the most serious problems, and they build up quietly.',
  },
  {
    title: 'They show daily friction',
    text: 'Failed rotations and workarounds tell you whether people can live with the platform.',
  },
  {
    title: 'They show readiness',
    text: 'If evidence is hard to find on a normal day, it will be harder during an audit.',
  },
];
