import { IconName } from '../ui/icons';
import { SceneName } from '../ui/scene';

/** What menus, lists and search engines need to know about a service. */
export interface ServicePage {
  readonly slug: string;
  readonly path: string;
  readonly name: string;
  readonly icon: IconName;
  readonly scene: SceneName;
  /** A few words under the name in lists. */
  readonly brief: string;
  /** Title and description for search results. */
  readonly pageTitle: string;
  readonly description: string;
}

/** One page per service. Each page answers one search. Its text is in service-details.ts. */
export const SERVICE_PAGES: readonly ServicePage[] = [
  {
    slug: 'cyberark-health-check',
    path: '/services/cyberark-health-check',
    name: 'CyberArk health check',
    icon: 'troubleshoot',
    scene: 'pulse',
    brief: 'What is wrong, and what to fix first',
    pageTitle: 'CyberArk Health Check by Certified Engineers',
    description:
      'Find out what is wrong with your CyberArk (Idira) platform, what matters most and how to fix it. A clear written report from certified engineers.',
  },
  {
    slug: 'cyberark-upgrades',
    path: '/services/cyberark-upgrades',
    name: 'CyberArk upgrades',
    icon: 'upgrade',
    scene: 'steps',
    brief: 'Rehearsed first, with a tested way back',
    pageTitle: 'CyberArk Upgrade Services: 12.6, 14 and 15',
    description:
      'Behind on CyberArk versions? We plan, rehearse and run your self-hosted upgrade, with a tested way back. See which versions lose support next.',
  },
  {
    slug: 'privilege-cloud-migration',
    path: '/services/privilege-cloud-migration',
    name: 'Privilege Cloud migration',
    icon: 'cloud_upload',
    scene: 'cloud',
    brief: 'From self-hosted to SaaS, in groups',
    pageTitle: 'CyberArk Privilege Cloud Migration',
    description:
      'Move from self-hosted CyberArk to Privilege Cloud (now Idira PAM SaaS) in planned groups, with a way back for each. See what changes and what stays yours.',
  },
  {
    slug: 'cyberark-implementation',
    path: '/services/cyberark-implementation',
    name: 'CyberArk implementation and design',
    icon: 'construction',
    scene: 'vault',
    brief: 'Designed, built, tested and handed over',
    pageTitle: 'CyberArk Implementation and Design',
    description:
      'CyberArk (Idira) design and implementation: secure build, SIEM and ITSM connections, account onboarding, formal testing and a proper handover.',
  },
  {
    slug: 'cpm-plugins-psm-connectors',
    path: '/services/cpm-plugins-psm-connectors',
    name: 'CPM plugins and PSM connectors',
    icon: 'cable',
    scene: 'plugin',
    brief: 'For systems nothing standard supports',
    pageTitle: 'CyberArk CPM Plugin and PSM Connector Development',
    description:
      'Custom CPM plugins and PSM connectors for systems that standard CyberArk connectors do not cover. Built, tested and documented so your team can own them.',
  },
  {
    slug: 'cyberark-managed-service',
    path: '/services/cyberark-managed-service',
    name: 'CyberArk managed service and support',
    icon: 'support_agent',
    scene: 'screen',
    brief: 'We run it, or we back up your team',
    pageTitle: 'CyberArk Managed Services and Support',
    description:
      'Certified engineers to run your CyberArk (Idira) platform or back up your own team: administration, onboarding, health checks and audit-ready reports.',
  },
  {
    slug: 'cyberark-audit-remediation',
    path: '/services/cyberark-audit-remediation',
    name: 'CyberArk audit findings',
    icon: 'fact_check',
    scene: 'evidence',
    brief: 'Fixed, with the evidence to close them',
    pageTitle: 'Fix CyberArk and PAM Audit Findings',
    description:
      'Audit finding on privileged access? We turn it into a plan, fix it with you and collect the evidence that closes it. Experienced with banks.',
  },
];

export const BANKS_PAGE: ServicePage = {
  slug: 'cyberark-for-banks',
  path: '/cyberark-for-banks',
  name: 'CyberArk for banks and financial services',
  icon: 'account_balance',
  scene: 'bank',
  brief: 'Change windows, regulators and systems that cannot stop',
  pageTitle: 'CyberArk for Banks and Financial Services',
  description:
    'CyberArk (Idira) specialists who have worked with LSEG, Nationwide, MUFG and Mizuho. Change windows, DORA evidence and systems that cannot stop.',
};

export function servicePage(slug: string | undefined): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
