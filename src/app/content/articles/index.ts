/** What lists and search engines need to know about an article. */
export interface ArticleSummary {
  /** Address of the article under /blog, and the name of its file in this folder. */
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly topic: string;
  readonly minutes: number;
}

export type ArticleBlock =
  | { readonly kind: 'heading' | 'paragraph'; readonly text: string }
  | { readonly kind: 'list'; readonly items: readonly string[] };

export interface ArticleBody {
  readonly byline: string;
  readonly blocks: readonly ArticleBlock[];
  readonly sources: readonly { readonly title: string; readonly url: string }[];
}

export type Article = ArticleSummary & ArticleBody;

/** Newest first. The first article is featured at the top of the blog. */
export const ARTICLES: readonly ArticleSummary[] = [
  {
    slug: 'cyberark-is-now-idira',
    title: 'CyberArk is now Idira: what changes, and what to do about it',
    summary:
      'The name is the easy part. Support, training and certifications have moved too. Here is what your team should check.',
    topic: 'Idira news',
    minutes: 4,
  },
  {
    slug: 'signs-your-pam-platform-needs-a-health-check',
    title: 'Seven signs your PAM platform needs a health check',
    summary:
      'Most platforms do not fail loudly. They drift. These are the signs we would look for first.',
    topic: 'Running PAM well',
    minutes: 3,
  },
  {
    slug: 'what-auditors-ask-about-privileged-access',
    title: 'What auditors ask about privileged access',
    summary:
      'The questions behind DORA and ISO 27001, in plain English, and the evidence worth having ready.',
    topic: 'Audit and compliance',
    minutes: 4,
  },
];

/** Article text is loaded only when somebody opens the article. */
const BODIES: Readonly<Record<string, () => Promise<{ readonly BODY: ArticleBody }>>> = {
  'cyberark-is-now-idira': () => import('./cyberark-is-now-idira'),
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
