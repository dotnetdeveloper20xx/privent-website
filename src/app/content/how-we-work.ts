import { Point } from './point';

export interface Stage extends Point {
  /** What the client receives at the end of the stage. */
  readonly deliverable: string;
}

export const STAGES: readonly Stage[] = [
  {
    title: 'Assess',
    text: 'We review your current state: health, coverage, configuration and audit gaps.',
    deliverable: 'A written view of where you stand',
  },
  {
    title: 'Design',
    text: 'We document the target design, including high availability and disaster recovery, and agree it with you.',
    deliverable: 'An approved design, with checkpoints',
  },
  {
    title: 'Build and test',
    text: 'We work from secure configuration baselines, integrate with your SIEM, ITSM and IAM tools, and test formally.',
    deliverable: 'Test and validation records',
  },
  {
    title: 'Hand over',
    text: 'We transfer knowledge to your team and write down how everything runs.',
    deliverable: 'Runbooks your team can use',
  },
  {
    title: 'Operate',
    text: 'If you want us to stay, we handle onboarding, health checks and platform operations.',
    deliverable: 'Audit-ready reports and evidence',
  },
];

export const WAYS_TO_WORK: readonly Point[] = [
  {
    title: 'A defined project',
    text: 'An assessment, design, upgrade or implementation with an agreed scope and a clear finish.',
  },
  {
    title: 'A managed service',
    text: 'We operate the platform with you: administration, onboarding, health checks and reporting.',
  },
  {
    title: 'Specialist support',
    text: 'Your team stays in charge and calls on us for difficult problems, custom connectors or training.',
  },
];

export const PROJECT_RISKS: readonly Point[] = [
  {
    title: 'People avoid the platform',
    text: 'We involve the administrators early and design around how they really work.',
  },
  {
    title: 'Go-live interrupts the business',
    text: 'We onboard in waves, test each one and agree the way back before we start.',
  },
  {
    title: 'Knowledge leaves with the consultants',
    text: 'Your team works alongside ours and keeps the designs and runbooks.',
  },
];

export const PROMISES: readonly Point[] = [
  {
    title: 'You deal with the specialists',
    text: 'The people who scope your work are the people who deliver it.',
  },
  {
    title: 'Nothing changes without approval',
    text: 'Designs and changes pass agreed checkpoints before they reach production.',
  },
  {
    title: 'You can run it without us',
    text: 'Knowledge transfer is part of the job, so staying with us is a choice.',
  },
];

export type Severity = 'critical' | 'high' | 'medium' | 'low';

export interface SupportPriority extends Point {
  readonly severity: Severity;
  readonly response: string;
}

export const SUPPORT_PRIORITIES: readonly SupportPriority[] = [
  {
    severity: 'critical',
    title: 'Critical',
    text: 'The platform is down or people cannot reach essential systems.',
    response: '[[Response time]]',
  },
  {
    severity: 'high',
    title: 'High',
    text: 'An important function has failed, with no simple way around it.',
    response: '[[Response time]]',
  },
  {
    severity: 'medium',
    title: 'Medium',
    text: 'Something is not working properly, but work can continue.',
    response: '[[Response time]]',
  },
  {
    severity: 'low',
    title: 'Low',
    text: 'A question, a small change or a request for advice.',
    response: '[[Response time]]',
  },
];

export const SUPPORT_HOURS = '[[Support hours, and whether you offer cover outside them]]';
