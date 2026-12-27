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
    text: 'We look at how people really use it, not only at the settings.',
    attention: [
      'Accounts that quietly stopped changing',
      'People who go around it, and why',
      'What stops if one server fails tonight',
    ],
    need: 'Someone who runs it every day.',
    done: 'You agree with the order of the list.',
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
    text: 'We settle the hard questions early, while they are cheap to answer.',
    attention: [
      'A model that still works when you grow',
      'Approvals that work at three in the morning',
      'How your other tools find out what happened',
    ],
    need: 'The people who will live with it.',
    done: 'Every decision has a reason and a name.',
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
    text: 'We also test what happens when something fails.',
    attention: [
      'Your own plugins, not only the standard ones',
      'Quiet systems before busy ones',
      'The way back, tried for real',
    ],
    need: 'Test systems and a change window.',
    done: 'Every test has a result.',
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
    text: 'Your team does the work while we watch.',
    attention: [
      'Your team fixes a real fault before we leave',
      'Runbooks for somebody who was just woken up',
      'An owner for every open question',
    ],
    need: 'Time for your team to work beside us.',
    done: 'Your team manages without asking us.',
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
    text: 'If you want us to stay, we look for the small signs early.',
    attention: [
      'Failures followed up before they pile up',
      'New systems brought in from the start',
      'Backups that are really restored',
    ],
    need: 'One person who decides priorities.',
    done: 'You want it back, and get it in order.',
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
  readonly icon: IconName;
  /** When to choose it. */
  readonly when: string;
  readonly leads: string;
  /** What we take care of. */
  readonly ours: readonly string[];
  /** What stays with the client. */
  readonly yours: readonly string[];
  readonly ends: string;
}

/** Every way answers the same questions, so they can be compared. */
export const WAYS_TO_WORK: readonly WayToWork[] = [
  {
    title: 'We deliver a project',
    icon: 'construction',
    when: 'You have a clear job: a design, an upgrade, a rescue.',
    leads: 'We lead, to a scope you have agreed',
    ours: ['Design', 'Build', 'Testing', 'Handover'],
    yours: ['Approvals', 'Change windows'],
    ends: 'When your team can run it without us.',
  },
  {
    title: 'We run it with you',
    icon: 'autorenew',
    when: 'The platform needs daily attention your team cannot give.',
    leads: 'We run it, within rules you set',
    ours: ['Administration', 'Onboarding', 'Health checks', 'Reports'],
    yours: ['Policy', 'Priorities', 'Approvals'],
    ends: 'When you choose to take it back, runbooks included.',
  },
  {
    title: 'We back up your team',
    icon: 'support_agent',
    when: 'Your team is capable and wants an expert to call.',
    leads: 'Your team leads',
    ours: ['Hard problems', 'Custom connectors', 'Training'],
    yours: ['Daily running', 'Every decision'],
    ends: 'When the problem is solved and explained.',
  },
];

/** What a client can expect from us, each aimed at a usual reason for PAM projects to fail. */
export const PROMISES: readonly Point[] = [
  {
    title: 'You deal with the specialists',
    text: 'The people you meet are the people who do the work.',
    icon: 'person',
  },
  {
    title: 'Your administrators have a say',
    text: 'We design around how they really work.',
    icon: 'task_alt',
  },
  {
    title: 'Nothing changes without approval',
    text: 'You sign off before it reaches production.',
    icon: 'fact_check',
  },
  {
    title: 'Go-live does not stop the business',
    text: 'We move in small steps, each with a way back.',
    icon: 'autorenew',
  },
  {
    title: 'You can run it without us',
    text: 'You keep the designs and runbooks.',
    icon: 'menu_book',
  },
];

/** The promises in practice, with a made-up change. */
export const CHANGE_EXAMPLE: StageExample = {
  kind: 'steps',
  title: 'Change: add a second connector server',
  steps: [
    'Your platform owner approves the design',
    'We try it, and the way back, on a test system',
    'You choose the change window',
    'The first accounts move, then we stop and check',
    'Your administrator moves the rest while we watch',
  ],
};

export type Severity = 'critical' | 'high' | 'medium' | 'low';

/** How urgent a problem is, and what we do before anything else. */
export const SUPPORT_PRIORITIES: readonly {
  readonly severity: Severity;
  readonly text: string;
  readonly first: string;
}[] = [
  { severity: 'critical', text: 'Nobody can work', first: 'People working again first' },
  {
    severity: 'high',
    text: 'Something important fails',
    first: 'A safe way around it, then the fix',
  },
  { severity: 'medium', text: 'Annoying, but work goes on', first: 'Fixed in a planned change' },
  { severity: 'low', text: 'A question or a small change', first: 'Answered and written down' },
];
