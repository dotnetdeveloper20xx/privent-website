import { IconName } from '../ui/icons';
import { Point } from './point';

export interface Stage extends Point {
  readonly icon: IconName;
  /** The parts of the stage, in the order they happen. */
  readonly parts: readonly string[];
  /** What the client receives at the end of the stage. */
  readonly deliverable: string;
}

export const STAGES: readonly Stage[] = [
  {
    title: 'Assess',
    icon: 'troubleshoot',
    text: 'We look at the platform and at how people really use it, then tell you what matters most.',
    parts: [
      'Platform health, versions and configuration',
      'Which privileged accounts are covered, and which are not',
      'Audit findings, processes and ownership',
    ],
    deliverable: 'A written view of where you stand',
  },
  {
    title: 'Design',
    icon: 'description',
    text: 'We document the target before anything is built, and agree it with the people who will live with it.',
    parts: [
      'Architecture, high availability and disaster recovery',
      'Safes, roles and approvals',
      'Connections to your SIEM, ITSM and IAM tools',
    ],
    deliverable: 'An approved design, with checkpoints',
  },
  {
    title: 'Build and test',
    icon: 'construction',
    text: 'We build to the design, prove it works, and only then let the business depend on it.',
    parts: [
      'Secure configuration baselines',
      'Integrations, connectors and account onboarding',
      'Formal testing, with a way back agreed first',
    ],
    deliverable: 'Test and validation records',
  },
  {
    title: 'Hand over',
    icon: 'menu_book',
    text: 'Your team learns the platform by working beside ours, not from a folder on the last day.',
    parts: [
      'Working sessions with your administrators',
      'Everyday tasks and recovery steps written down',
      'Open questions answered before we step back',
    ],
    deliverable: 'Runbooks your team can use',
  },
  {
    title: 'Operate',
    icon: 'support_agent',
    text: 'If you want us to stay, we keep the platform healthy while your team gets on with its work.',
    parts: [
      'Account onboarding and lifecycle',
      'Proactive health checks',
      'Platform operations and reporting',
    ],
    deliverable: 'Audit-ready reports and evidence',
  },
];

export interface WayToWork {
  readonly title: string;
  readonly terms: readonly { readonly label: string; readonly text: string }[];
}

/** Every way answers the same five questions, in the same order, so they can be compared. */
export const WAYS_TO_WORK: readonly WayToWork[] = [
  {
    title: 'We deliver a project',
    terms: [
      { label: 'Choose this when', text: 'You have a clear job: a design, an upgrade, a rescue.' },
      { label: 'Who leads', text: 'We do, to a scope you have agreed.' },
      { label: 'We take care of', text: 'Design, build, testing and handover.' },
      { label: 'You keep', text: 'Approvals and change windows.' },
      { label: 'It ends', text: 'When your team can run it without us.' },
    ],
  },
  {
    title: 'We run it with you',
    terms: [
      {
        label: 'Choose this when',
        text: 'The platform needs daily attention your team cannot give.',
      },
      { label: 'Who leads', text: 'We run it, within rules you set.' },
      { label: 'We take care of', text: 'Administration, onboarding, health checks and reports.' },
      { label: 'You keep', text: 'Policy, priorities and approvals.' },
      { label: 'It ends', text: 'When you choose to take it back, runbooks included.' },
    ],
  },
  {
    title: 'We back up your team',
    terms: [
      { label: 'Choose this when', text: 'Your team is capable and wants an expert to call.' },
      { label: 'Who leads', text: 'Your team does.' },
      { label: 'We take care of', text: 'Hard problems, custom connectors and training.' },
      { label: 'You keep', text: 'Daily running and every decision.' },
      { label: 'It ends', text: 'When the problem is solved and explained.' },
    ],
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
  /** What we do before anything else. */
  readonly first: string;
}

export const SUPPORT_PRIORITIES: readonly SupportPriority[] = [
  {
    severity: 'critical',
    title: 'Critical',
    text: 'The platform is down or people cannot reach essential systems.',
    first: 'Get people working again. The full cause comes after.',
  },
  {
    severity: 'high',
    title: 'High',
    text: 'An important function has failed, with no simple way around it.',
    first: 'Find a safe way around it, then make the permanent fix.',
  },
  {
    severity: 'medium',
    title: 'Medium',
    text: 'Something is not working properly, but work can continue.',
    first: 'Trace the cause and fix it in a planned change.',
  },
  {
    severity: 'low',
    title: 'Low',
    text: 'A question, a small change or a request for advice.',
    first: 'Answer it, and write it down for the next person who asks.',
  },
];
