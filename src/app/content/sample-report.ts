import { Severity } from './how-we-work';
import { Point } from './point';

/*
 * An example report for a made-up client. Its figures match the Client Check examples in
 * client-check.ts. Never replace them with real client data.
 */

export const REPORT = {
  client: 'Northwind Finance',
  platform: 'Privilege Cloud',
  rating: 'Needs attention',
  summary:
    'The platform works and people use it. It is also more fragile than it looks: one connector server carries more than half of all accounts, and some people who have left can still sign in. Both can be put right within a month.',
} as const;

export const REPORT_FIGURES: readonly { readonly value: string; readonly label: string }[] = [
  { value: '75%', label: 'of 1,956 accounts under control. The target is 90%' },
  { value: '11 of 19', label: 'connector servers healthy' },
  { value: '27 of 61', label: 'Safes in good shape' },
  { value: '60', label: 'people without multi-factor sign-in' },
];

export type AreaRating = 'Good' | 'Improve' | 'Act now';

export const REPORT_AREAS: readonly {
  readonly title: string;
  readonly rating: AreaRating;
  readonly text: string;
}[] = [
  {
    title: 'Connector servers',
    rating: 'Act now',
    text: '3 of 19 are offline and 5 have a problem.',
  },
  {
    title: 'Resilience',
    rating: 'Act now',
    text: 'If one server fails, 1,090 accounts stop rotating.',
  },
  {
    title: 'People and sign-in',
    rating: 'Act now',
    text: '8 leavers and 11 people from a past supplier still have access.',
  },
  {
    title: 'Versions',
    rating: 'Improve',
    text: '34 components are supported, 3 end soon and 4 are out of support.',
  },
  {
    title: 'Password changes',
    rating: 'Improve',
    text: '359 passwords are overdue. The last action failed on 247 accounts.',
  },
  {
    title: 'Safes and permissions',
    rating: 'Improve',
    text: '19 of 61 Safes need work now. 22 have no identifiable owner.',
  },
  {
    title: 'Coverage',
    rating: 'Improve',
    text: '193 accounts were discovered but never onboarded.',
  },
  {
    title: 'Sessions',
    rating: 'Improve',
    text: '8.2% of sessions in the last 30 days ended with a failure.',
  },
];

export interface ReportFinding {
  readonly severity: Severity;
  readonly title: string;
  readonly found: string;
  readonly matters: string;
  readonly action: string;
  readonly effort: string;
  readonly due: string;
}

export const REPORT_FINDINGS: readonly ReportFinding[] = [
  {
    severity: 'critical',
    title: 'Three connector servers are offline',
    found: 'They stopped reporting and no alert was raised.',
    matters: 'Accounts that depend on them are not being changed, and nobody was told.',
    action: 'Restore them, find the cause, then send an alert when any connector stops.',
    effort: '2 to 3 days',
    due: 'Within 14 days',
  },
  {
    severity: 'high',
    title: 'One server carries 1,090 accounts',
    found: 'More than half of all accounts are changed by a single connector server.',
    matters: 'If it fails, their passwords stop changing until it is rebuilt.',
    action: 'Add a second connector on a different server, then test losing the first.',
    effort: '3 to 5 days',
    due: 'Within 30 days',
  },
  {
    severity: 'high',
    title: 'People who have left can still sign in',
    found: '8 leavers and 11 people from a past supplier have working access.',
    matters: 'This is the first thing an auditor or an attacker would look for.',
    action: 'Disable all 19 today. Then link access to the HR and supplier leaver process.',
    effort: 'Half a day, then 3 days',
    due: 'Within 30 days',
  },
  {
    severity: 'high',
    title: '60 people sign in without multi-factor',
    found: 'Most are local users created during the first rollout.',
    matters: 'One stolen password would be enough to open the platform.',
    action: 'Move them to directory sign-in with multi-factor, and close the exceptions.',
    effort: '2 to 4 days',
    due: 'Within 30 days',
  },
  {
    severity: 'high',
    title: 'An upgrade is stuck, and 4 components are out of support',
    found: 'One connector upgrade did not finish. One server still runs Windows Server 2012.',
    matters: 'Unsupported components do not receive security fixes.',
    action: 'Review the logs, repeat the upgrade in a change window and replace the old server.',
    effort: '5 to 8 days',
    due: 'Within 30 days',
  },
  {
    severity: 'medium',
    title: 'Password changes fail, and the list is ignored',
    found: '359 are overdue, 247 failed last time and 90 have automatic management switched off.',
    matters: 'Nobody can say which passwords are old for a good reason.',
    action: 'Group the failures by cause, fix the largest group first and give the rest a date.',
    effort: '5 to 10 days',
    due: 'Within 90 days',
  },
  {
    severity: 'medium',
    title: 'Too many people can see passwords',
    found:
      'On 33 Safes more people can retrieve passwords than need to. 14 high-value Safes have no approval step.',
    matters: 'Seeing a password removes the protection that recorded sessions give you.',
    action: 'Give each Safe an owner, cut retrieve rights and switch on approval for the 14.',
    effort: '8 to 12 days',
    due: 'Within 90 days',
  },
  {
    severity: 'medium',
    title: '193 known accounts are still outside',
    found: 'Discovery found them. No owner or date was ever set.',
    matters: 'They keep the client below its own target of 90%.',
    action: 'Rank them by risk and bring them in as three groups.',
    effort: '10 to 15 days',
    due: 'Within 90 days',
  },
];

export const REPORT_PLAN: readonly { readonly title: string; readonly items: readonly string[] }[] =
  [
    {
      title: 'First 14 days',
      items: [
        'Bring the three connectors back',
        'Disable the 19 leavers and past supplier users',
        'Alert when a connector stops',
      ],
    },
    {
      title: 'By day 30',
      items: [
        'Second connector for the 1,090 accounts, tested',
        'Multi-factor for the remaining 60 people',
        'Finish the stuck upgrade and retire Windows Server 2012',
      ],
    },
    {
      title: 'By day 90',
      items: [
        'Failed changes fixed by cause',
        'An owner for every Safe, and approval on the 14',
        'The 193 known accounts onboarded in three groups',
      ],
    },
  ];

/** What a reader must know before relying on the report. */
export const REPORT_LIMITS: readonly Point[] = [
  {
    title: 'What we could not assess',
    text: 'The version of 12 components could not be read. They are counted as unknown, not as healthy.',
  },
  {
    title: 'What we did not do',
    text: 'We changed no settings and retrieved no passwords. This was a review, not a penetration test.',
  },
  {
    title: 'How the effort was estimated',
    text: 'In working days for one engineer, without waiting time for approvals and change windows.',
  },
];

/** Four findings of the example report, each led by its figure, for the Home page. */
export const HIDDEN_PROBLEMS: readonly {
  readonly figure: string;
  readonly label: string;
  readonly finding: ReportFinding;
}[] = [
  {
    figure: '1,090',
    label: 'accounts depend on a single server',
    finding: REPORT_FINDINGS[1],
  },
  {
    figure: '19',
    label: 'people have left and can still sign in',
    finding: REPORT_FINDINGS[2],
  },
  {
    figure: '60',
    label: 'people sign in with only a password',
    finding: REPORT_FINDINGS[3],
  },
  {
    figure: '3',
    label: 'servers are offline and nobody was told',
    finding: REPORT_FINDINGS[0],
  },
];
