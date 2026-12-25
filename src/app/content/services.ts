import { IconName } from '../ui/icons';
import { Point } from './point';

export interface ServiceArea {
  readonly slug: string;
  readonly title: string;
  readonly icon: IconName;
  /** What a client would say when they need this, shown on the home page. */
  readonly ask: string;
  /** Title and description for search results. */
  readonly pageTitle: string;
  readonly description: string;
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
    pageTitle: 'CyberArk Health Check and Audit Help',
    description:
      'Find out what is wrong with your CyberArk (Idira) platform, what matters most and how to fix it. Health checks and audit help from certified engineers.',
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
    pageTitle: 'CyberArk Implementation and Upgrades',
    description:
      'CyberArk (Idira) design, implementation and upgrades: secure build, SIEM and ITSM connections, formal testing, a tested way back and a proper handover.',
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
    pageTitle: 'CyberArk CPM Plugin and PSM Connector Development',
    description:
      'Custom CPM plugins and PSM connectors for systems that standard CyberArk connectors do not cover. Built, tested and documented so your team can own them.',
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
    pageTitle: 'CyberArk Managed Services and Support',
    description:
      'Certified engineers to run your CyberArk (Idira) platform or back up your own team: administration, onboarding, health checks and audit-ready reports.',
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
        text: 'Practical CyberArk training for administrators and engineers, shaped around the way you use the platform.',
      },
    ],
  },
];

export function serviceArea(slug: string | undefined): ServiceArea | undefined {
  return SERVICE_AREAS.find((area) => area.slug === slug);
}

/** Products the team works with. */
export const COVERAGE: readonly string[] = [
  'Self-hosted PAM',
  'Privilege Cloud (now PAM SaaS)',
  'Shared services platform (ISPSS)',
  'Secure Cloud Access',
  'Secure Infrastructure Access',
  'Secure Web Sessions',
  'Workforce Password Management',
  'Endpoint Privilege Manager',
  'Secrets Management',
];
