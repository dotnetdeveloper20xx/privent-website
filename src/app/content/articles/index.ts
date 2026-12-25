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
}

export type ArticleBlock =
  | { readonly kind: 'heading' | 'paragraph'; readonly text: string }
  | { readonly kind: 'list'; readonly items: readonly string[] };

export interface ArticleBody {
  readonly blocks: readonly ArticleBlock[];
  readonly sources: readonly { readonly title: string; readonly url: string }[];
}

/** Shown under every article title. */
export const BYLINE = 'By the PRiVENT team, December 2026';

export type Article = ArticleSummary & ArticleBody;

/** Newest first. The first article is featured at the top of the blog. */
export const ARTICLES: readonly ArticleSummary[] = [
  {
    slug: 'cyberark-is-now-idira',
    title: 'CyberArk is now Idira: what changes, and what to do about it',
    summary:
      'The name is the easy part. Support, training and certifications have moved too. Here is what your team should check.',
    topic: 'Idira news',
    minutes: 3,
    scene: 'rename',
  },
  {
    slug: 'self-hosted-or-saas-what-really-changes',
    title: 'Self-hosted or SaaS: what really changes when you move',
    summary:
      'Some work disappears, some stays with you, and a few familiar tools stop working. Find out which before you plan the dates.',
    topic: 'Planning and upgrades',
    minutes: 3,
    scene: 'cloud',
  },
  {
    slug: 'who-owns-your-machine-and-ai-identities',
    title: 'Who owns your machine and AI identities?',
    summary:
      'Most of the accounts in your organisation do not belong to a person. AI agents are adding more. Start with ownership.',
    topic: 'Machine identities',
    minutes: 2,
    scene: 'agents',
  },
  {
    slug: 'onboard-privileged-accounts-in-waves',
    title: 'How to onboard privileged accounts without stopping the business',
    summary:
      'Onboarding everything at once is how projects stall. Start with the accounts that matter most, and make each wave easier than the last.',
    topic: 'Running PAM well',
    minutes: 2,
    scene: 'path',
  },
  {
    slug: 'when-a-system-needs-its-own-cpm-plugin',
    title: 'When a system needs its own CPM plugin',
    summary:
      'The password that nobody rotates is usually on the system with no standard connector. Here is how we decide what to build, and how to keep it working.',
    topic: 'Integrations',
    minutes: 3,
    scene: 'plugin',
  },
  {
    slug: 'prepare-for-a-self-hosted-upgrade',
    title: 'A calm upgrade: how to prepare for a self-hosted version change',
    summary:
      'Upgrades go wrong in the weeks before, not on the night. This is the preparation we would want to see.',
    topic: 'Planning and upgrades',
    minutes: 3,
    scene: 'steps',
  },
  {
    slug: 'signs-your-pam-platform-needs-a-health-check',
    title: 'Seven signs your PAM platform needs a health check',
    summary:
      'Most platforms do not fail loudly. They drift. These are the signs we would look for first.',
    topic: 'Running PAM well',
    minutes: 2,
    scene: 'pulse',
  },
  {
    slug: 'what-auditors-ask-about-privileged-access',
    title: 'What auditors ask about privileged access',
    summary:
      'The questions behind DORA and ISO 27001, in plain English, and the evidence worth having ready.',
    topic: 'Audit and compliance',
    minutes: 2,
    scene: 'evidence',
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
