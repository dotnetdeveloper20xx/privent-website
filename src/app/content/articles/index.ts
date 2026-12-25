import { SceneName } from '../../ui/scene';

/** What lists and search engines need to know about an article. */
export interface ArticleSummary {
  /** Address of the article under /blog, and the name of its file in this folder. */
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly topic: string;
  readonly minutes: number;
  /** Drawing beside the article when it is shown large. */
  readonly scene: SceneName;
  /** Slugs of the services this article leads to. The first is offered at the end of the article. */
  readonly services: readonly string[];
}

export type ArticleBlock =
  | { readonly kind: 'heading' | 'paragraph'; readonly text: string }
  | { readonly kind: 'list'; readonly items: readonly string[] }
  | {
      readonly kind: 'table';
      readonly caption: string;
      readonly head: readonly string[];
      /** The first cell of each row is its heading. */
      readonly rows: readonly (readonly string[])[];
    };

export interface ArticleBody {
  readonly blocks: readonly ArticleBlock[];
  readonly sources: readonly { readonly title: string; readonly url: string }[];
  /** Day the facts were last compared with the sources, for articles that depend on dates or versions. */
  readonly checked?: string;
}

/** Shown under every article title. */
export const BYLINE = 'By the PRiVENT team, December 2026';

export type Article = ArticleSummary & ArticleBody;

/** Newest first. The first article is featured at the top of the blog. */
export const ARTICLES: readonly ArticleSummary[] = [
  {
    slug: 'your-next-step-is-15-2',
    title: 'On CyberArk 15.0 or 14.4? Why Your Next Step Is 15.2',
    summary:
      'Both versions still have a support date. Neither will get another security fix. What the December advisories mean, and why 14.4 takes two steps.',
    topic: 'Planning and upgrades',
    minutes: 3,
    scene: 'path',
    services: ['cyberark-upgrades', 'cyberark-for-banks'],
  },
  {
    slug: 'pvwa-after-nemesiis',
    title: 'Your PVWA Was Exposed to NemesIIS. What to Do After the Patch',
    summary:
      'There were two Microsoft fixes, not one. Check both, look for signs of a visitor, and change credentials in the right order.',
    topic: 'Security updates',
    minutes: 4,
    scene: 'screen',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'the-secret-may-still-be-in-the-log',
    title: 'You Upgraded the Vault. The Secret May Still Be in the Log',
    summary:
      'Three December advisories need work after the upgrade: change the passwords, then find the old logs and every copy of them.',
    topic: 'Security updates',
    minutes: 3,
    scene: 'vault',
    services: ['cyberark-health-check'],
  },
  {
    slug: 'windows-server-2016-connectors',
    title: 'Your Privilege Cloud Connectors Still Run on Windows Server 2016',
    summary:
      'Support ends on 12 January 2027. What that changes, and what teams forget when they build the new servers.',
    topic: 'Planning and upgrades',
    minutes: 3,
    scene: 'cloud',
    services: ['privilege-cloud-migration'],
  },
  {
    slug: 'where-the-idira-documents-disagree',
    title: 'Three Places the Idira Documents Disagree',
    summary:
      'Two official pages, two different answers. What each one said on 25 December 2026, and how to stay safe either way.',
    topic: 'Troubleshooting',
    minutes: 3,
    scene: 'pages',
    services: ['cpm-plugins-psm-connectors'],
  },
  {
    slug: 'cpm-to-secrets-rotation-no-way-back',
    title: 'Moving from CPM to Secrets Rotation Service: There Is No Way Back',
    summary:
      'You can run the move yourself, and you cannot undo it. The limits, one quiet change, and ten questions to ask first.',
    topic: 'Planning and upgrades',
    minutes: 3,
    scene: 'agents',
    services: ['privilege-cloud-migration'],
  },
  {
    slug: 'as400-and-mainframe-connectors-in-15-2',
    title: 'CyberArk 15.2 Drops Its AS400 and Mainframe Connectors. Now What?',
    summary:
      'The vendor’s advice is not to upgrade PSM if you need them. Here are three choices, and how to pick one.',
    topic: 'Integrations',
    minutes: 3,
    scene: 'plugin',
    services: ['cpm-plugins-psm-connectors'],
  },
  {
    slug: 'four-things-that-can-stop-a-15-2-upgrade',
    title: 'Four Things That Can Stop a CyberArk 15.2 Upgrade',
    summary:
      'Old keys, a DNS name, the wrong order and an old Threat Analytics server. Check all four before you book the date.',
    topic: 'Planning and upgrades',
    minutes: 3,
    scene: 'steps',
    services: ['cyberark-upgrades'],
  },
  {
    slug: 'epm-is-moving-the-final-dates',
    title: 'EPM Is Moving to Idira: The Final Dates and What Breaks',
    summary:
      'The last extension has been given. Find the date for your region, and start with the agents, because they take the longest.',
    topic: 'Planning and upgrades',
    minutes: 2,
    scene: 'partners',
    services: ['cyberark-implementation'],
  },
  {
    slug: 'idira-this-month-december-2026',
    title: 'Idira This Month: Only the Changes That Need You',
    summary:
      'December 2026. The notices with a deadline, in date order, and who each one affects. The rest can wait.',
    topic: 'Idira news',
    minutes: 2,
    scene: 'globe',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'cyberark-is-now-idira',
    title: 'Why CyberArk Is Now Idira, and What Your Team Should Do',
    summary:
      'The name is the easy part. Support, training and certifications have moved too. Here is what your team should check.',
    topic: 'Idira news',
    minutes: 3,
    scene: 'rename',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'self-hosted-or-saas-what-really-changes',
    title: 'CyberArk Self-Hosted vs Privilege Cloud: What Really Changes',
    summary:
      'Some work disappears, some stays with you, and a few familiar tools stop working. Find out which before you plan the dates.',
    topic: 'Planning and upgrades',
    minutes: 3,
    scene: 'cloud',
    services: ['privilege-cloud-migration'],
  },
  {
    slug: 'who-owns-your-machine-and-ai-identities',
    title: 'Machine Identity Security: Who Owns Your Machine and AI Accounts?',
    summary:
      'Most of the accounts in your organisation do not belong to a person. AI agents are adding more. Start with ownership.',
    topic: 'Machine identities',
    minutes: 2,
    scene: 'agents',
    services: ['cyberark-implementation'],
  },
  {
    slug: 'onboard-privileged-accounts-in-waves',
    title: 'CyberArk Onboarding Process: How to Do It in Waves',
    summary:
      'Onboarding everything at once is how projects stall. Start with the accounts that matter most, and make each wave easier than the last.',
    topic: 'Running PAM well',
    minutes: 2,
    scene: 'path',
    services: ['cyberark-implementation'],
  },
  {
    slug: 'when-a-system-needs-its-own-cpm-plugin',
    title: 'CyberArk CPM Plugins: When You Need a Custom One',
    summary:
      'The password that nobody rotates is usually on the system with no standard connector. Here is how we decide what to build, and how to keep it working.',
    topic: 'Integrations',
    minutes: 3,
    scene: 'plugin',
    services: ['cpm-plugins-psm-connectors'],
  },
  {
    slug: 'prepare-for-a-self-hosted-upgrade',
    title: 'CyberArk Upgrade Process: How to Prepare for a Calm One',
    summary:
      'Upgrades go wrong in the weeks before, not on the night. This is the preparation we would want to see.',
    topic: 'Planning and upgrades',
    minutes: 3,
    scene: 'steps',
    services: ['cyberark-upgrades', 'cyberark-for-banks'],
  },
  {
    slug: 'signs-your-pam-platform-needs-a-health-check',
    title: 'Seven Signs Your CyberArk Platform Needs Attention',
    summary:
      'Most platforms do not fail loudly. They drift. These are the signs we would look for first.',
    topic: 'Running PAM well',
    minutes: 2,
    scene: 'pulse',
    services: ['cyberark-health-check'],
  },
  {
    slug: 'what-auditors-ask-about-privileged-access',
    title: 'Privileged Access Rights: What ISO 27001 and DORA Auditors Ask',
    summary:
      'The questions behind DORA and ISO 27001, in plain English, and the evidence worth having ready.',
    topic: 'Audit and compliance',
    minutes: 2,
    scene: 'evidence',
    services: ['cyberark-audit-remediation', 'cyberark-for-banks', 'cyberark-health-check'],
  },
];

/** Article text is loaded only when somebody opens the article. */
const BODIES: Readonly<Record<string, () => Promise<{ readonly BODY: ArticleBody }>>> = {
  'cyberark-is-now-idira': () => import('./cyberark-is-now-idira'),
  'self-hosted-or-saas-what-really-changes': () =>
    import('./self-hosted-or-saas-what-really-changes'),
  'who-owns-your-machine-and-ai-identities': () =>
    import('./who-owns-your-machine-and-ai-identities'),
  'onboard-privileged-accounts-in-waves': () => import('./onboard-privileged-accounts-in-waves'),
  'when-a-system-needs-its-own-cpm-plugin': () =>
    import('./when-a-system-needs-its-own-cpm-plugin'),
  'prepare-for-a-self-hosted-upgrade': () => import('./prepare-for-a-self-hosted-upgrade'),
  'signs-your-pam-platform-needs-a-health-check': () =>
    import('./signs-your-pam-platform-needs-a-health-check'),
  'what-auditors-ask-about-privileged-access': () =>
    import('./what-auditors-ask-about-privileged-access'),
  'your-next-step-is-15-2': () => import('./your-next-step-is-15-2'),
  'pvwa-after-nemesiis': () => import('./pvwa-after-nemesiis'),
  'the-secret-may-still-be-in-the-log': () => import('./the-secret-may-still-be-in-the-log'),
  'windows-server-2016-connectors': () => import('./windows-server-2016-connectors'),
  'where-the-idira-documents-disagree': () => import('./where-the-idira-documents-disagree'),
  'cpm-to-secrets-rotation-no-way-back': () => import('./cpm-to-secrets-rotation-no-way-back'),
  'as400-and-mainframe-connectors-in-15-2': () =>
    import('./as400-and-mainframe-connectors-in-15-2'),
  'four-things-that-can-stop-a-15-2-upgrade': () =>
    import('./four-things-that-can-stop-a-15-2-upgrade'),
  'epm-is-moving-the-final-dates': () => import('./epm-is-moving-the-final-dates'),
  'idira-this-month-december-2026': () => import('./idira-this-month-december-2026'),
};

export function articleSummary(slug: string | undefined): ArticleSummary | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export async function loadArticle(slug: string): Promise<Article> {
  const summary = articleSummary(slug);
  const load = BODIES[slug];
  if (!summary || !load) {
    throw new Error(`Unknown article: ${slug}`);
  }
  return { ...summary, ...(await load()).BODY };
}
