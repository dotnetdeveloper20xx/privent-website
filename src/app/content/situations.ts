import { IconName } from '../ui/icons';

/** The parts of the map on the home page. */
export type MapPart =
  | 'admins'
  | 'suppliers'
  | 'apps'
  | 'signIn'
  | 'sessions'
  | 'vault'
  | 'passwords'
  | 'recovery'
  | 'trail'
  | 'servers'
  | 'databases'
  | 'cloud'
  | 'special';

export interface MapNode {
  readonly part: MapPart;
  readonly label: string;
  readonly icon: IconName;
}

export const MAP: {
  readonly people: readonly MapNode[];
  readonly platform: readonly MapNode[];
  readonly systems: readonly MapNode[];
} = {
  people: [
    { part: 'admins', label: 'Administrators', icon: 'person' },
    { part: 'suppliers', label: 'Suppliers', icon: 'storefront' },
    { part: 'apps', label: 'Apps and AI agents', icon: 'smart_toy' },
  ],
  platform: [
    { part: 'signIn', label: 'Approvals', icon: 'verified_user' },
    { part: 'sessions', label: 'Sessions', icon: 'desktop_windows' },
    { part: 'vault', label: 'Vault', icon: 'lock' },
    { part: 'passwords', label: 'Passwords', icon: 'autorenew' },
    { part: 'recovery', label: 'Recovery', icon: 'shield' },
    { part: 'trail', label: 'Audit trail', icon: 'fact_check' },
  ],
  systems: [
    { part: 'servers', label: 'Servers', icon: 'dns' },
    { part: 'databases', label: 'Databases', icon: 'database' },
    { part: 'cloud', label: 'Cloud', icon: 'cloud' },
    { part: 'special', label: 'Specialist systems', icon: 'cable' },
  ],
};

export interface Situation {
  readonly slug: string;
  /** What a visitor would say. */
  readonly label: string;
  readonly icon: IconName;
  /** Slug of the service that answers it. */
  readonly service: string;
  readonly title: string;
  readonly text: string;
  readonly receive: readonly string[];
  /** The parts of the map that light up, each with a few words about it. */
  readonly marks: Partial<Readonly<Record<MapPart, string>>>;
}

/** Reasons to call in a specialist. What we do and deliver is described in service-details.ts. */
export const SITUATIONS: readonly Situation[] = [
  {
    slug: 'audit',
    label: 'An audit is coming',
    icon: 'fact_check',
    service: 'cyberark-audit-remediation',
    title: 'Have the answers ready before they ask',
    text: 'We fix the findings with you and collect the evidence as we go.',
    receive: [
      'A plan for each finding',
      'The fix, tested and approved',
      'An evidence pack for your auditor',
    ],
    marks: {
      admins: 'Do leavers still have access?',
      signIn: 'Who approved it?',
      vault: 'Who can retrieve what, and why?',
      trail: 'Evidence that closes the finding',
    },
  },
  {
    slug: 'upgrade',
    label: 'An upgrade is due',
    icon: 'upgrade',
    service: 'cyberark-upgrades',
    title: 'Rehearse it first, then use your change window',
    text: 'We run the whole upgrade in a test environment, so the plan is based on a real run.',
    receive: ['A plan with a tested way back', 'A record of every test', 'Updated runbooks'],
    marks: {
      vault: 'Backup restored and proven first',
      sessions: 'Connectors, tested again',
      passwords: 'Your plugins, tested again',
      recovery: 'A tested way back',
    },
  },
  {
    slug: 'cloud',
    label: 'We are moving to the cloud',
    icon: 'cloud_upload',
    service: 'privilege-cloud-migration',
    title: 'Move in groups, each with a way back',
    text: 'Before setting a date, we agree what the vendor takes over and what stays with you.',
    receive: [
      'What moves, changes and retires',
      'Test records for every group',
      'A new break-glass procedure',
    ],
    marks: {
      signIn: 'The vendor runs the web portal',
      vault: 'The vendor runs and upgrades it',
      sessions: 'Connector servers stay yours',
      passwords: 'Connector servers stay yours',
      trail: 'Reports and scripts need a new answer',
    },
  },
  {
    slug: 'failing',
    label: 'Password changes keep failing',
    icon: 'autorenew',
    service: 'cyberark-health-check',
    title: 'Find the cause behind each group of failures',
    text: 'It may be a setting, a permission, or a system that needs its own plugin.',
    receive: [
      'A report on where you stand',
      'Findings ranked by risk',
      'What to fix first, and what can wait',
    ],
    marks: {
      passwords: 'Why does it fail?',
      servers: 'A setting?',
      databases: 'A permission?',
      special: 'Its own plugin?',
    },
  },
  {
    slug: 'left',
    label: 'The people who built it have left',
    icon: 'person',
    service: 'cyberark-health-check',
    title: 'We work out how it was built, and write it down',
    text: 'Then we make safe what is not, starting with what matters most.',
    receive: [
      'A report on where you stand',
      'Findings ranked by risk',
      'What to fix first, and what can wait',
    ],
    marks: {
      signIn: 'Who approves now?',
      vault: 'Which Safes have no owner?',
      recovery: 'Can it really be restored?',
      trail: 'Could you show who had access?',
    },
  },
  {
    slug: 'connect',
    label: 'One system will not connect',
    icon: 'cable',
    service: 'cpm-plugins-psm-connectors',
    title: 'A connector built and tested for that system',
    text: 'We first check that you need one. The best plugin is the one you never have to maintain.',
    receive: [
      'A working plugin or connector',
      'Test records for your version',
      'Documents your team can own',
    ],
    marks: {
      sessions: 'Recorded like any other',
      passwords: 'Verify, change and reconcile',
      special: 'No longer managed by hand',
    },
  },
  {
    slug: 'new',
    label: 'We are starting from the beginning',
    icon: 'construction',
    service: 'cyberark-implementation',
    title: 'Designed, built and tested with your team',
    text: 'Your administrators run it with us before they run it alone.',
    receive: [
      'A platform your team can run',
      'Links to your security tools',
      'The first accounts under control',
    ],
    marks: {
      signIn: 'Agreed before we build',
      sessions: 'Isolated and recorded',
      vault: 'Safes and roles with owners',
      passwords: 'Accounts join in waves',
      recovery: 'Tested before go-live',
      trail: 'Connected to your SIEM',
    },
  },
  {
    slug: 'support',
    label: 'We need more hands',
    icon: 'support_agent',
    service: 'cyberark-managed-service',
    title: 'We run it for you, or stand behind your team',
    text: 'You keep policy, priorities and approvals, and can take it back whenever you choose.',
    receive: ['Audit-ready reports', 'Runbooks that stay up to date', 'Training, if you want it'],
    marks: {
      admins: 'Our engineers beside your team',
      passwords: 'Failures followed up',
      recovery: 'Regular health checks',
      trail: 'A report in plain terms',
    },
  },
];
