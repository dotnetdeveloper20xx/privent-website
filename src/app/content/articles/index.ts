import { DoodleName } from '../../ui/doodle';
import { IconName } from '../../ui/icons';

/** What lists and search engines need to know about an article. */
export interface ArticleSummary {
  /** Address of the article under /blog, and the name of its file in this folder. */
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly topic: (typeof TOPICS)[number]['name'];
  /** The moment somebody needs this article. An article without one has no reason to exist. */
  readonly when: string;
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

/** The menu of the blog, by the job the reader has to do. The slug is the topic in the address. */
export const TOPICS = [
  {
    slug: 'upgrade-self-hosted',
    name: 'Upgrade self-hosted',
    icon: 'upgrade',
    wash: 'wash-blue',
    about: 'Which version to choose, what stops an upgrade, and what each version drops.',
  },
  {
    slug: 'move-to-the-cloud',
    name: 'Move to the cloud',
    icon: 'cloud_upload',
    wash: 'wash-lilac',
    about:
      'Privilege Cloud, connector servers and Endpoint Privilege Manager, with the traps on the way.',
  },
  {
    slug: 'fix-and-secure',
    name: 'Fix and secure',
    icon: 'troubleshoot',
    wash: 'wash-peach',
    about:
      'What to check after a patch, and what to do when a password change or a document lets you down.',
  },
  {
    slug: 'design-and-audit',
    name: 'Design and audit',
    icon: 'fact_check',
    wash: 'wash-green',
    about: 'Standing rights, machine identities and the evidence that auditors ask for.',
  },
  {
    slug: 'licences-and-support',
    name: 'Licences and support',
    icon: 'description',
    wash: 'wash-yellow',
    about: 'What you already pay for, what to ask before you renew, and where to find help.',
  },
  {
    slug: 'cyberark-is-now-idira',
    name: 'CyberArk is now Idira',
    icon: 'autorenew',
    wash: 'tint',
    about: 'The new names, the new owner and what it means for your platform.',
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
    topic: 'CyberArk is now Idira',
    when: 'Somebody asks you why the name changed',
    minutes: 4,
    doodle: 'rename',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'what-you-get-with-idira',
    title: 'What You Get with Idira, and What Costs Extra',
    summary:
      'It depends on the CyberArk licence you already have. What each one includes, and what to ask before a sales meeting.',
    topic: 'Licences and support',
    when: 'You want to know what your licence already includes',
    minutes: 4,
    doodle: 'licence',
    services: ['cyberark-health-check', 'cyberark-managed-service'],
  },
  {
    slug: 'cyberark-old-names-and-new-names',
    title: 'CyberArk Product Names and Their New Idira Names',
    summary:
      'Old name, new name and the names from before that. Every product in one place, and the parts with no new name.',
    topic: 'CyberArk is now Idira',
    when: 'A document uses a name you do not recognise',
    minutes: 3,
    doodle: 'names',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'idira-support-documents-training-community',
    title: 'Where to Find Idira Support, Documents, Licences and Training',
    summary:
      'The old CyberArk community has closed. Where each thing went, and what stops people at the door.',
    topic: 'Licences and support',
    when: 'You need a support case, a licence file or a manual',
    minutes: 4,
    doodle: 'signpost',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'who-is-palo-alto-networks',
    title: 'Who Is Palo Alto Networks, and Is It Good for Idira?',
    summary:
      'The company behind the platform you run. The real benefits, the open questions, and what to ask them.',
    topic: 'CyberArk is now Idira',
    when: 'You want to know who owns your platform now',
    minutes: 4,
    doodle: 'company',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'palo-alto-networks-products-for-cyberark-people',
    title: 'Palo Alto Networks Products, Explained for Idira (CyberArk) People',
    summary:
      'Strata, Prisma, Cortex and the rest. What each one does, and where it meets privileged access.',
    topic: 'CyberArk is now Idira',
    when: 'Strata, Prisma or Cortex comes up in a meeting',
    minutes: 4,
    doodle: 'products',
    services: ['cyberark-implementation'],
  },
  {
    slug: 'stay-upgrade-or-move-to-the-cloud',
    title: 'Idira (CyberArk) Self-Hosted: Stay, Upgrade or Move to the Cloud?',
    summary:
      'Six questions that decide it, where the answers usually point, and how to defend your choice.',
    topic: 'Upgrade self-hosted',
    when: 'You have to defend staying, upgrading or moving',
    minutes: 4,
    doodle: 'fork',
    services: ['privilege-cloud-migration', 'cyberark-upgrades', 'cyberark-for-banks'],
  },
  {
    slug: 'ten-questions-before-you-renew',
    title: 'Ten Questions to Ask Before You Renew Idira (CyberArk)',
    summary:
      'For the engineer who will live with the result. What to ask, what a good answer sounds like, and when to start.',
    topic: 'Licences and support',
    when: 'Your renewal is coming',
    minutes: 4,
    doodle: 'questions',
    services: ['cyberark-health-check', 'cyberark-for-banks'],
  },
  {
    slug: 'zero-standing-privilege-in-a-cyberark-setup',
    title: 'Zero Standing Privilege: What It Changes in an Idira (CyberArk) Setup',
    summary:
      'A vaulted password is not the same thing. What happens in a session, what changes for you, and where to start.',
    topic: 'Design and audit',
    when: 'You are asked to remove standing rights',
    minutes: 6,
    doodle: 'minutes',
    services: ['cyberark-implementation'],
  },
  {
    slug: 'who-owns-your-machine-and-ai-identities',
    title: 'Securing AI Agents and Machine Accounts with Idira',
    summary:
      'An agent that can change things is a privileged user. NIST’s ten ideas in plain words, and which product does what.',
    topic: 'Design and audit',
    when: 'A team wants to give an AI agent access',
    minutes: 4,
    doodle: 'robot',
    services: ['cyberark-implementation'],
  },
  {
    slug: 'what-auditors-ask-about-privileged-access',
    title: 'Privileged Access Rights: What ISO 27001 and DORA Auditors Ask',
    summary:
      'Five questions, the evidence behind each one, and where to find it in an Idira (CyberArk) platform.',
    topic: 'Design and audit',
    when: 'An ISO 27001 or DORA audit is on the calendar',
    minutes: 3,
    doodle: 'audit',
    services: ['cyberark-audit-remediation', 'cyberark-for-banks', 'cyberark-health-check'],
  },
  {
    slug: 'self-hosted-or-saas-what-really-changes',
    title: 'Idira (CyberArk) Self-Hosted vs Privilege Cloud: What Really Changes',
    summary:
      'What you stop doing, what stays with you, what does not come across, and the days when no password changes.',
    topic: 'Move to the cloud',
    when: 'You are planning a move to Privilege Cloud',
    minutes: 4,
    doodle: 'cloud',
    services: ['privilege-cloud-migration'],
  },
  {
    slug: 'your-next-step-is-15-2',
    title: 'Idira (CyberArk) Support Dates: How to Choose Your Next Version',
    summary:
      'A version can be supported for a year and never get another security fix. How to read the policy, and why 15.0 and 14.4 lead to 15.2.',
    topic: 'Upgrade self-hosted',
    when: 'You are on 14.x or 15.0 and must pick a version',
    minutes: 4,
    doodle: 'versions',
    services: ['cyberark-upgrades', 'cyberark-for-banks'],
  },
  {
    slug: 'four-things-that-can-stop-a-15-2-upgrade',
    title: 'Idira (CyberArk) 15.2 Upgrade: Four Things That Can Stop It',
    summary:
      'Old keys, a DNS name, the wrong order and an old Threat Analytics server. Then the preparation that makes any upgrade dull.',
    topic: 'Upgrade self-hosted',
    when: 'You are about to book the change window for 15.2',
    minutes: 4,
    doodle: 'barrier',
    services: ['cyberark-upgrades', 'cyberark-for-banks'],
  },
  {
    slug: 'cpm-to-secrets-rotation-no-way-back',
    title: 'Moving from CPM to Secrets Rotation Service: There Is No Way Back',
    summary:
      'You can run the move yourself, and you cannot undo it. The limits, one quiet change, and ten questions to ask first.',
    topic: 'Move to the cloud',
    when: 'You are about to press Migrate',
    minutes: 3,
    doodle: 'oneway',
    services: ['privilege-cloud-migration'],
  },
  {
    slug: 'windows-server-2016-connectors',
    title: 'Replacing Idira (CyberArk) Connector Servers When Windows Runs Out of Support',
    summary:
      'Windows Server 2016 is the current case. A safe order of work, and the list of things teams forget.',
    topic: 'Move to the cloud',
    when: 'Your connectors still run on Windows Server 2016',
    minutes: 3,
    doodle: 'server',
    services: ['privilege-cloud-migration'],
  },
  {
    slug: 'epm-is-moving-the-final-dates',
    title: 'Endpoint Privilege Manager Moves to Idira: The Dates and What Breaks',
    summary:
      'Find the date for your region, and start with the agents. They take the longest, and activation cannot be undone.',
    topic: 'Move to the cloud',
    when: 'You use Endpoint Privilege Manager on the old console',
    minutes: 3,
    doodle: 'calendar',
    services: ['cyberark-implementation'],
  },
  {
    slug: 'as400-and-mainframe-connectors-in-15-2',
    title: 'Idira (CyberArk) 15.2 Drops Its AS400 and Mainframe Connectors. Now What?',
    summary:
      'The vendor’s advice is not to upgrade PSM if you need them. Here are three choices, and how to pick one.',
    topic: 'Upgrade self-hosted',
    when: 'You reach AS400 or a mainframe through PSM',
    minutes: 3,
    doodle: 'mainframe',
    services: ['cpm-plugins-psm-connectors'],
  },
  {
    slug: 'pvwa-after-nemesiis',
    title: 'After a Web Server Flaw: What to Do on PVWA Once It Is Patched',
    summary:
      'A patch closes the door. It does not tell you who came in. What to look for, and which credentials to change first.',
    topic: 'Fix and secure',
    when: 'You patched PVWA and wonder who came in before',
    minutes: 4,
    doodle: 'patch',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'the-secret-may-still-be-in-the-log',
    title: 'You Upgraded the Vault. The Secret May Still Be in the Log',
    summary:
      'Three advisories need work after the upgrade: change the passwords, then find the old logs and every copy of them.',
    topic: 'Fix and secure',
    when: 'You upgraded, but the old logs are still there',
    minutes: 3,
    doodle: 'log',
    services: ['cyberark-health-check'],
  },
  {
    slug: 'where-the-idira-documents-disagree',
    title: 'Four Places the Idira Documents Disagree',
    summary:
      'Two official pages, two different answers. What each one says, and how to stay safe either way.',
    topic: 'Fix and secure',
    when: 'Two official pages give you two answers',
    minutes: 3,
    doodle: 'disagree',
    services: ['cpm-plugins-psm-connectors'],
  },
  {
    slug: 'when-a-system-needs-its-own-cpm-plugin',
    title: 'Idira (CyberArk) CPM Plugins: When You Need a Custom One',
    summary:
      'The password that nobody rotates is usually on the system with no standard connector. How to decide, and how to build one that lasts.',
    topic: 'Fix and secure',
    when: 'No standard plugin fits the system',
    minutes: 3,
    doodle: 'plugin',
    services: ['cpm-plugins-psm-connectors'],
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
  'palo-alto-networks-products-for-cyberark-people': () =>
    import('./palo-alto-networks-products-for-cyberark-people'),
  'stay-upgrade-or-move-to-the-cloud': () => import('./stay-upgrade-or-move-to-the-cloud'),
  'ten-questions-before-you-renew': () => import('./ten-questions-before-you-renew'),
  'zero-standing-privilege-in-a-cyberark-setup': () =>
    import('./zero-standing-privilege-in-a-cyberark-setup'),
  'who-owns-your-machine-and-ai-identities': () =>
    import('./who-owns-your-machine-and-ai-identities'),
  'what-auditors-ask-about-privileged-access': () =>
    import('./what-auditors-ask-about-privileged-access'),
  'self-hosted-or-saas-what-really-changes': () =>
    import('./self-hosted-or-saas-what-really-changes'),
  'your-next-step-is-15-2': () => import('./your-next-step-is-15-2'),
  'four-things-that-can-stop-a-15-2-upgrade': () =>
    import('./four-things-that-can-stop-a-15-2-upgrade'),
  'cpm-to-secrets-rotation-no-way-back': () => import('./cpm-to-secrets-rotation-no-way-back'),
  'windows-server-2016-connectors': () => import('./windows-server-2016-connectors'),
  'epm-is-moving-the-final-dates': () => import('./epm-is-moving-the-final-dates'),
  'as400-and-mainframe-connectors-in-15-2': () =>
    import('./as400-and-mainframe-connectors-in-15-2'),
  'pvwa-after-nemesiis': () => import('./pvwa-after-nemesiis'),
  'the-secret-may-still-be-in-the-log': () => import('./the-secret-may-still-be-in-the-log'),
  'where-the-idira-documents-disagree': () => import('./where-the-idira-documents-disagree'),
  'when-a-system-needs-its-own-cpm-plugin': () =>
    import('./when-a-system-needs-its-own-cpm-plugin'),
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
