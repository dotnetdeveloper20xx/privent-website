import { IconName } from '../ui/icons';
import { Point } from './point';

export interface ServiceArea {
  readonly slug: string;
  readonly title: string;
  readonly icon: IconName;
  /** What a client would say when they need this, shown on the home page. */
  readonly ask: string;
  /** Slugs of the pages with the detail, most relevant first. */
  readonly pages: readonly string[];
  /** Who this is for. */
  readonly audience: string;
  readonly services: readonly Point[];
}

export const SERVICE_AREAS: readonly ServiceArea[] = [
  {
    slug: 'assess',
    title: 'Health check and audit help',
    icon: 'troubleshoot',
    ask: '“Something is not right, and an audit is coming.”',
    pages: ['cyberark-health-check', 'cyberark-audit-remediation'],
    audience:
      'For teams who inherited a platform, have an audit coming, or suspect something is not right.',
    services: [
      {
        title: 'Current state assessment',
        text: 'We compare what you have with what you need: coverage, design, process and ownership. You get priorities, not a long list of everything.',
      },
      {
        title: 'Health check',
        text: 'A technical review of the platform itself, including configuration, versions, performance, backup and recovery.',
      },
      {
        title: 'Audit remediation',
        text: 'We turn audit findings into a plan, fix them with you and collect the evidence that shows they are closed.',
      },
    ],
  },
  {
    slug: 'build',
    title: 'Implementation and upgrades',
    icon: 'construction',
    ask: '“We need this designed, built or upgraded properly.”',
    pages: ['cyberark-implementation', 'cyberark-upgrades', 'privilege-cloud-migration'],
    audience: 'For new deployments, major changes and versions that have fallen behind.',
    services: [
      {
        title: 'Solution design',
        text: 'Documented designs for self-hosted, SaaS or a mix, with high availability and disaster recovery considered from the start.',
      },
      {
        title: 'Installation and implementation',
        text: 'We build from secure configuration baselines, connect your SIEM, SOAR, ITSM and IAM platforms, and test formally before go-live.',
      },
      {
        title: 'Upgrades',
        text: 'Planned, rehearsed and reversible, so you move forward without interrupting the people who depend on the platform.',
      },
    ],
  },
  {
    slug: 'connect',
    title: 'Plugins and connectors',
    icon: 'cable',
    ask: '“Nothing standard connects to this system.”',
    pages: ['cpm-plugins-psm-connectors'],
    audience:
      'For the applications and devices that are still managed by hand because nothing standard fits.',
    services: [
      {
        title: 'CPM plugin development',
        text: 'Custom plugins that rotate and verify credentials on systems the standard platforms do not support.',
      },
      {
        title: 'PSM connection development',
        text: 'Custom connections so sessions to specialist applications are isolated and recorded like any other.',
      },
      {
        title: 'Secrets and certificates',
        text: 'Secrets management for applications and pipelines, and security for the certificate lifecycle.',
      },
    ],
  },
  {
    slug: 'operate',
    title: 'Managed service and support',
    icon: 'support_agent',
    ask: '“We want experienced hands beside our team.”',
    pages: ['cyberark-managed-service'],
    audience: 'For teams who want experienced hands, for a while or for good.',
    services: [
      {
        title: 'Managed service',
        text: 'Secure administration, account onboarding, lifecycle governance, proactive health checks and audit-ready reporting.',
      },
      {
        title: 'Operational support',
        text: 'Specialist help behind your own team when an issue needs deeper platform knowledge.',
      },
      {
        title: 'Training',
        text: 'Practical Idira (CyberArk) training for administrators and engineers, shaped around the way you use the platform.',
      },
    ],
  },
];

/** Products the team works with, and what each one is for. */
export const COVERAGE: readonly Point[] = [
  {
    title: 'Self-hosted PAM',
    text: 'The vault, password changes and recorded sessions on your own servers.',
    icon: 'dns',
  },
  {
    title: 'Privilege Cloud (now PAM SaaS)',
    text: 'The vault as a service, with the connectors still on your side.',
    icon: 'cloud',
  },
  {
    title: 'Shared services platform (ISPSS)',
    text: 'One place for sign-in, users and administration across the SaaS products.',
    icon: 'router',
  },
  {
    title: 'Secure Cloud Access',
    text: 'Access to cloud consoles for the time it is needed, with no standing rights.',
    icon: 'cloud_upload',
  },
  {
    title: 'Secure Infrastructure Access',
    text: 'Short-lived access to servers, databases and Kubernetes clusters.',
    icon: 'database',
  },
  {
    title: 'Secure Web Sessions',
    text: 'Extra checks and a record of what happens in sensitive web applications.',
    icon: 'desktop_windows',
  },
  {
    title: 'Workforce Password Management',
    text: 'A safe place for the business passwords that staff use every day.',
    icon: 'person',
  },
  {
    title: 'Endpoint Privilege Manager',
    text: 'Removes local admin rights and controls which applications may run.',
    icon: 'shield',
  },
  {
    title: 'Secrets Management',
    text: 'Keeps passwords and keys out of code, scripts and pipelines.',
    icon: 'lock',
  },
];
