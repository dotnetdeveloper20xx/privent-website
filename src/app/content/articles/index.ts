import { DoodleName } from '../../ui/doodle';
import { IconName } from '../../ui/icons';

/** What lists and search engines need to know about an article. */
export interface ArticleSummary {
  /** Address of the article under /blog, and the name of its file in this folder. */
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly topic: (typeof TOPICS)[number]['name'];
  readonly minutes: number;
  /** What is drawn on the board beside the article. */
  readonly doodle: DoodleName;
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
}

/** Shown under every article title. */
export const BYLINE = 'By the PRiVENT team';

export type Article = ArticleSummary & ArticleBody;

/** The menu of the blog, in the order it is shown. The slug is the topic in the address. */
export const TOPICS = [
  {
    slug: 'understanding-the-change',
    name: 'Understanding the change',
    icon: 'autorenew',
    wash: 'wash-yellow',
    about: 'Why CyberArk is now Idira, who is behind it, and what else they make.',
  },
  {
    slug: 'already-run-cyberark',
    name: 'If you already run Idira (CyberArk)',
    icon: 'dns',
    wash: 'wash-blue',
    about: 'What you have, what you can do next, and where to find help.',
  },
  {
    slug: 'going-deeper',
    name: 'Going deeper',
    icon: 'school',
    wash: 'wash-green',
    about: 'Where privileged access is going, and what auditors ask about it.',
  },
] as const satisfies readonly {
  readonly slug: string;
  readonly name: string;
  readonly about: string;
  readonly icon: IconName;
  /** The pale colour of the topic in the theme. */
  readonly wash: string;
}[];

/** The most useful first. */
export const ARTICLES: readonly ArticleSummary[] = [
  {
    slug: 'cyberark-is-now-idira',
    title: 'Why CyberArk Is Now Idira, and What It Really Changes',
    summary:
      'The reasons behind the purchase and the new name, what stays the same, and what we would watch.',
    topic: 'Understanding the change',
    minutes: 4,
    doodle: 'rename',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'what-you-get-with-idira',
    title: 'What You Get with Idira, and What Costs Extra',
    summary:
      'It depends on the CyberArk licence you already have. What each one includes, and what to ask before a sales meeting.',
    topic: 'If you already run Idira (CyberArk)',
    minutes: 4,
    doodle: 'licence',
    services: ['cyberark-health-check', 'cyberark-managed-service'],
  },
  {
    slug: 'cyberark-old-names-and-new-names',
    title: 'CyberArk Product Names and Their New Idira Names',
    summary:
      'Old name, new name and the names from before that. Every product in one place, and the parts with no new name.',
    topic: 'Understanding the change',
    minutes: 3,
    doodle: 'names',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'idira-support-documents-training-community',
    title: 'Where to Find Idira Support, Documents, Licences and Training',
    summary:
      'The old CyberArk community has closed. Where each thing went, and what stops people at the door.',
    topic: 'If you already run Idira (CyberArk)',
    minutes: 4,
    doodle: 'signpost',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'who-is-palo-alto-networks',
    title: 'Who Is Palo Alto Networks, and Is It Good for Idira?',
    summary:
      'The company behind the platform you run, what else it makes, the real benefits and the open questions.',
    topic: 'Understanding the change',
    minutes: 5,
    doodle: 'company',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'stay-upgrade-or-move-to-the-cloud',
    title: 'Idira (CyberArk) Self-Hosted: Stay, Upgrade or Move to the Cloud?',
    summary:
      'Six questions that decide it, where the answers usually point, and how to defend your choice.',
    topic: 'If you already run Idira (CyberArk)',
    minutes: 4,
    doodle: 'fork',
    services: ['privilege-cloud-migration', 'cyberark-upgrades', 'cyberark-for-banks'],
  },
  {
    slug: 'ten-questions-before-you-renew',
    title: 'Ten Questions to Ask Before You Renew Idira (CyberArk)',
    summary:
      'For the engineer who will live with the result. What to ask, what a good answer sounds like, and when to start.',
    topic: 'If you already run Idira (CyberArk)',
    minutes: 4,
    doodle: 'questions',
    services: ['cyberark-health-check', 'cyberark-for-banks'],
  },
  {
    slug: 'zero-standing-privilege-in-a-cyberark-setup',
    title: 'Zero Standing Privilege: What It Changes in an Idira (CyberArk) Setup',
    summary:
      'A vaulted password is not the same thing. What happens in a session, what changes for you, and where to start.',
    topic: 'Going deeper',
    minutes: 6,
    doodle: 'minutes',
    services: ['cyberark-implementation'],
  },
  {
    slug: 'who-owns-your-machine-and-ai-identities',
    title: 'Securing AI Agents and Machine Accounts with Idira',
    summary:
      'An agent that can change things is a privileged user. NIST’s ten ideas in plain words, and which product does what.',
    topic: 'Going deeper',
    minutes: 4,
    doodle: 'robot',
    services: ['cyberark-implementation'],
  },
  {
    slug: 'what-auditors-ask-about-privileged-access',
    title: 'Privileged Access Rights: What ISO 27001 and DORA Auditors Ask',
    summary:
      'Five questions, the evidence behind each one, and where to find it in an Idira (CyberArk) platform.',
    topic: 'Going deeper',
    minutes: 3,
    doodle: 'audit',
    services: ['cyberark-audit-remediation', 'cyberark-for-banks', 'cyberark-health-check'],
  },
  {
    slug: 'your-next-step-is-15-2',
    title: 'Idira (CyberArk) Support Dates: How to Choose Your Next Version',
    summary:
      'A version can be supported for a year and never get another security fix. How to read the policy, and why 15.0 and 14.4 lead to 15.2.',
    topic: 'If you already run Idira (CyberArk)',
    minutes: 4,
    doodle: 'versions',
    services: ['cyberark-upgrades', 'cyberark-for-banks'],
  },
];

/** Article text is loaded only when somebody opens the article. */
const BODIES: Readonly<Record<string, () => Promise<{ readonly BODY: ArticleBody }>>> = {
  'cyberark-is-now-idira': () => import('./cyberark-is-now-idira'),
  'what-you-get-with-idira': () => import('./what-you-get-with-idira'),
  'cyberark-old-names-and-new-names': () => import('./cyberark-old-names-and-new-names'),
  'idira-support-documents-training-community': () =>
    import('./idira-support-documents-training-community'),
  'who-is-palo-alto-networks': () => import('./who-is-palo-alto-networks'),
  'stay-upgrade-or-move-to-the-cloud': () => import('./stay-upgrade-or-move-to-the-cloud'),
  'ten-questions-before-you-renew': () => import('./ten-questions-before-you-renew'),
  'zero-standing-privilege-in-a-cyberark-setup': () =>
    import('./zero-standing-privilege-in-a-cyberark-setup'),
  'who-owns-your-machine-and-ai-identities': () =>
    import('./who-owns-your-machine-and-ai-identities'),
  'what-auditors-ask-about-privileged-access': () =>
    import('./what-auditors-ask-about-privileged-access'),
  'your-next-step-is-15-2': () => import('./your-next-step-is-15-2'),
};

/** The topic that an article belongs to. */
export function topicOf(article: ArticleSummary): (typeof TOPICS)[number] {
  return TOPICS.find(({ name }) => name === article.topic) ?? TOPICS[0];
}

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
