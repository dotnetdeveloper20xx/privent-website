import { IconName } from '../ui/icons';

/** One of the four numbered places on the platform map of the home page. */
export interface ServiceArea {
  readonly slug: string;
  readonly title: string;
  readonly icon: IconName;
  /** What a client would say when they need this, shown on the home page. */
  readonly ask: string;
  /** Slugs of the pages with the detail, most relevant first. */
  readonly pages: readonly string[];
}

export const SERVICE_AREAS: readonly ServiceArea[] = [
  {
    slug: 'assess',
    title: 'Health check and audit help',
    icon: 'troubleshoot',
    ask: '“Something is not right, and an audit is coming.”',
    pages: ['cyberark-health-check', 'cyberark-audit-remediation'],
  },
  {
    slug: 'build',
    title: 'Implementation and upgrades',
    icon: 'construction',
    ask: '“We need this designed, built or upgraded properly.”',
    pages: ['cyberark-implementation', 'cyberark-upgrades', 'privilege-cloud-migration'],
  },
  {
    slug: 'connect',
    title: 'Plugins and connectors',
    icon: 'cable',
    ask: '“Nothing standard connects to this system.”',
    pages: ['cpm-plugins-psm-connectors'],
  },
  {
    slug: 'operate',
    title: 'Managed service and support',
    icon: 'support_agent',
    ask: '“We want experienced hands beside our team.”',
    pages: ['cyberark-managed-service'],
  },
];

export interface ServiceItem {
  readonly name: string;
  readonly text: string;
  /** Slug of the page with the detail. */
  readonly page?: string;
}

export interface ServiceStage {
  readonly slug: string;
  readonly title: string;
  readonly icon: IconName;
  /** One short line, also shown on the home page. */
  readonly brief: string;
  readonly items: readonly ServiceItem[];
  readonly get: readonly string[];
}

/** Everything a client can ask us for, in the order a platform needs it. */
export const SERVICE_STAGES: readonly ServiceStage[] = [
  {
    slug: 'assess',
    title: 'Assess',
    icon: 'troubleshoot',
    brief: 'Know where you stand',
    items: [
      { name: 'Health check', text: 'What is weak, and why', page: 'cyberark-health-check' },
      { name: 'Audit review', text: 'What an auditor would find today' },
      { name: 'Roadmap', text: 'What to do first, next and later' },
    ],
    get: ['Findings, worst first', 'What to do about each one', 'A plan with dates'],
  },
  {
    slug: 'design',
    title: 'Design',
    icon: 'description',
    brief: 'Decide it once, and decide it well',
    items: [
      {
        name: 'Architecture',
        text: 'Self-hosted, cloud or both',
        page: 'cyberark-implementation',
      },
      { name: 'Governance', text: 'Who owns it, who approves, who checks' },
      { name: 'Project planning', text: 'People, steps and change windows' },
    ],
    get: ['A design you approve', 'A reason for every decision', 'A project plan'],
  },
  {
    slug: 'build',
    title: 'Build',
    icon: 'construction',
    brief: 'Installed, upgraded or moved',
    items: [
      {
        name: 'Implementation',
        text: 'Built, tested and handed over',
        page: 'cyberark-implementation',
      },
      { name: 'Upgrades', text: 'Rehearsed, with a way back', page: 'cyberark-upgrades' },
      {
        name: 'Cloud migration',
        text: 'In groups, never all at once',
        page: 'privilege-cloud-migration',
      },
      {
        name: 'Plugins',
        text: 'For systems nothing standard supports',
        page: 'cpm-plugins-psm-connectors',
      },
    ],
    get: ['A tested platform', 'Test records', 'Runbooks for your team'],
  },
  {
    slug: 'onboard',
    title: 'Onboard',
    icon: 'cable',
    brief: 'Bring everything in, in the right order',
    items: [
      { name: 'Accounts', text: 'Found, ranked and brought in' },
      { name: 'Applications', text: 'Passwords out of scripts and files' },
      { name: 'Teams', text: 'Shown how, until it is a habit' },
    ],
    get: ['An owner for every account', 'A list of what is still outside', 'Trained users'],
  },
  {
    slug: 'run',
    title: 'Run',
    icon: 'autorenew',
    brief: 'Looked after every day, week and month',
    items: [
      {
        name: 'Managed service',
        text: 'We run it, or we back up your team',
        page: 'cyberark-managed-service',
      },
    ],
    get: ['A calm platform', 'A monthly report', 'People who know your setup'],
  },
  {
    slug: 'fix',
    title: 'Fix',
    icon: 'update',
    brief: 'Something is wrong. Call us',
    items: [
      { name: 'Troubleshooting', text: 'We find the cause, not only a way around it' },
      { name: 'Urgent support', text: 'People working again first' },
      {
        name: 'Audit findings',
        text: 'Closed, with the evidence',
        page: 'cyberark-audit-remediation',
      },
    ],
    get: ['It works again', 'The cause, in writing', 'A step that stops it coming back'],
  },
];

/** What running a platform means, for the calendar. An engineer should confirm the tasks. */
export const RUN_CALENDAR: readonly { readonly when: string; readonly tasks: readonly string[] }[] =
  [
    { when: 'Every day', tasks: ['Health checks', 'Failed password changes', 'Access requests'] },
    { when: 'Every week', tasks: ['Onboarding', 'Planned changes', 'Old accounts removed'] },
    { when: 'Every month', tasks: ['Report', 'Access review', 'Plan for next month'] },
  ];

/** Products the team works with. */
export const COVERAGE: readonly string[] = [
  'Self-hosted PAM',
  'Privilege Cloud',
  'Shared services (ISPSS)',
  'Secure Cloud Access',
  'Secure Infrastructure Access',
  'Secure Web Sessions',
  'Workforce Password Management',
  'Endpoint Privilege Manager',
  'Secrets Management',
];
