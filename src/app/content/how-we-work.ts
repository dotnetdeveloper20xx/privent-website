import { IconName } from '../ui/icons';
import { Point } from './point';

/** A page from what the client receives, with made-up contents. */
export type StageExample =
  | {
      readonly kind: 'findings';
      readonly rows: readonly {
        readonly severity: Severity;
        readonly text: string;
        readonly next: string;
      }[];
    }
  | {
      readonly kind: 'decisions';
      readonly rows: readonly { readonly question: string; readonly decision: string }[];
    }
  | {
      readonly kind: 'tests';
      readonly rows: readonly {
        readonly test: string;
        readonly result: string;
        readonly passed: boolean;
      }[];
    }
  | { readonly kind: 'steps'; readonly title: string; readonly steps: readonly string[] }
  | {
      readonly kind: 'figures';
      readonly rows: readonly {
        readonly label: string;
        readonly value: string;
        /** Share of the whole, shown as a bar. */
        readonly percent: number;
      }[];
    };

export interface Stage extends Point {
  readonly icon: IconName;
  /** What we pay attention to, that is easy to miss. */
  readonly attention: readonly string[];
  /** What we ask of the client. */
  readonly need: string;
  /** How both sides know that the stage is finished. */
  readonly done: string;
  /** What the client receives at the end of the stage. */
  readonly deliverable: string;
  readonly example: StageExample;
}

export const STAGES: readonly Stage[] = [
  {
    title: 'Assess',
    icon: 'troubleshoot',
    text: 'A platform can be green on every dashboard and still leave the door open. We look at how people really use it, not only at how it is configured.',
    attention: [
      'Accounts that dropped out of password rotation, and nobody noticed',
      'People who go round the PSM, and what makes them do it',
      'What stops working if you lose one server tonight',
    ],
    need: 'Someone who runs the platform every day, and your last audit findings.',
    done: 'You agree with the order of the list, not only with what is on it.',
    deliverable: 'A list of findings, worst first',
    example: {
      kind: 'findings',
      rows: [
        {
          severity: 'critical',
          text: 'The emergency account has never been tested',
          next: 'Test it this week, with two people',
        },
        {
          severity: 'high',
          text: '22 Safes have no owner who still works here',
          next: 'Name an owner before the next access review',
        },
        {
          severity: 'medium',
          text: 'All cloud password changes depend on one connector server',
          next: 'Add a second one on different hardware',
        },
      ],
    },
  },
  {
    title: 'Design',
    icon: 'description',
    text: 'Most PAM designs describe servers. Ours also settles the questions that cause arguments a year later, while they are still cheap to answer.',
    attention: [
      'A Safe model that still makes sense with ten times the accounts',
      'Approvals that people will follow at three in the morning',
      'How your SIEM, ITSM and IAM tools find out what happened',
    ],
    need: 'The people who will live with the design, in the room before it is approved.',
    done: 'Each decision has a reason and a name beside it.',
    deliverable: 'An approved design, with every decision explained',
    example: {
      kind: 'decisions',
      rows: [
        {
          question: 'Who owns a Safe?',
          decision: 'The team that owns the system, never the PAM team',
        },
        {
          question: 'How do we get in when everything is down?',
          decision: 'Two sealed accounts, tested on a fixed date',
        },
        {
          question: 'When may a session skip approval?',
          decision: 'During an open incident, and it is reviewed the next day',
        },
      ],
    },
  },
  {
    title: 'Build and test',
    icon: 'construction',
    text: 'Anybody can test that a password changes. We test what happens when it does not, because that is the day your users remember.',
    attention: [
      'Your own plugins and connectors, not only the standard ones',
      'Accounts in waves, the quiet systems before the busy ones',
      'The way back, tried for real before the change window',
    ],
    need: 'Test systems that look like the real ones, and an approved change window.',
    done: 'Every test has a result, also the ones that failed the first time.',
    deliverable: 'Test records you can show an auditor',
    example: {
      kind: 'tests',
      rows: [
        { test: 'One PSM server stops in mid-session', result: 'Passed', passed: true },
        {
          test: 'A password change fails half way',
          result: 'Passed',
          passed: true,
        },
        { test: 'The second site takes over the vault', result: 'Passed', passed: true },
        {
          test: 'Return to the old version',
          result: 'Too slow, repeat',
          passed: false,
        },
      ],
    },
  },
  {
    title: 'Hand over',
    icon: 'menu_book',
    text: 'A folder on the last day is not a handover. Your administrators do the work while we watch, until they no longer look round for us.',
    attention: [
      'Your team fixes a real fault before we leave',
      'Runbooks written for somebody who was woken up',
      'Every open question answered, or given an owner',
    ],
    need: 'Time for your administrators to work beside us, not after hours.',
    done: 'Your team completes a runbook without asking us anything.',
    deliverable: 'Runbooks your team can use',
    example: {
      kind: 'steps',
      title: 'Runbook: a connector server is down',
      steps: [
        'Check which password changes and sessions use it',
        'Confirm that the second server has taken the work',
        'Save the logs before you restart anything',
        'Restart, then test one account from each platform',
        'Write down the cause, or who is looking for it',
      ],
    },
  },
  {
    title: 'Operate',
    icon: 'support_agent',
    text: 'If you want us to stay, we look for the small signs: the change that needed three attempts, the certificate that ends next month.',
    attention: [
      'Failed password changes followed up before they pile up',
      'New systems onboarded as part of their project, not a year later',
      'Restores tested, because a backup alone proves nothing',
    ],
    need: 'The rules we work within, and one person who decides priorities.',
    done: 'It ends when you want it back, with the runbooks up to date.',
    deliverable: 'A monthly report that says what changed',
    example: {
      kind: 'figures',
      rows: [
        { label: 'Password changes that worked first time', value: '97%', percent: 97 },
        { label: 'Known accounts under management', value: '91%', percent: 91 },
        { label: 'Safes with a confirmed owner', value: '84%', percent: 84 },
        { label: 'Findings closed on time', value: '9 of 12', percent: 75 },
      ],
    },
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
