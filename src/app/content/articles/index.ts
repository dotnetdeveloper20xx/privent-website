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
  /** An answer is the short version, at the top of the article. */
  | { readonly kind: 'heading' | 'paragraph' | 'answer'; readonly text: string }
  | { readonly kind: 'list'; readonly items: readonly string[] }
  | {
      readonly kind: 'table';
      readonly caption: string;
      readonly head: readonly string[];
      /** The first cell of each row is its heading. */
      readonly rows: readonly (readonly string[])[];
    }
  /** Things to do or check, in this order. */
  | {
      readonly kind: 'steps';
      readonly items: readonly { readonly title: string; readonly text: string }[];
    }
  /** Boxes in a row, with an arrow between each two. */
  | {
      readonly kind: 'diagram';
      readonly caption: string;
      readonly boxes: readonly { readonly name: string; readonly text: string }[];
      readonly arrows: readonly { readonly text: string; readonly both?: true }[];
    }
  /** A link to another article. */
  | { readonly kind: 'article'; readonly slug: string };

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
    slug: 'engineer-to-engineer',
    name: 'Engineer to engineer',
    icon: 'cable',
    wash: 'wash-sky',
    about: 'How the parts work together, why it was built that way, and what to check first.',
  },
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
    about: 'How to remove standing rights, and the evidence that auditors ask for.',
  },
  {
    slug: 'names-licences-and-support',
    name: 'Names, licences and support',
    icon: 'description',
    wash: 'wash-yellow',
    about: 'What each product is called now, what you already pay for, and where to find help.',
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
    slug: 'i-cannot-connect-what-to-check',
    title: '“I Can’t Connect”: What to Check, in Order',
    summary:
      'From the Safe to the server: who is affected, which permission is missing, and which message points where.',
    topic: 'Engineer to engineer',
    when: 'Somebody is waiting and the session will not open',
    minutes: 5,
    doodle: 'cannotconnect',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'check-the-target-system-first',
    title: 'The Password Will Not Change: What to Check on the Target System',
    summary:
      'The port, the sign-in, the rights and the password rules. Then which one to run: change, verify or reconcile.',
    topic: 'Engineer to engineer',
    when: 'A password change fails and the platform looks healthy',
    minutes: 5,
    doodle: 'target',
    services: ['cyberark-managed-service', 'cpm-plugins-psm-connectors'],
  },
  {
    slug: 'sia-or-psm',
    title: 'SIA or PSM: Which One for Which System?',
    summary:
      'Both record a privileged session. One is made for servers and databases, the other can open almost anything.',
    topic: 'Engineer to engineer',
    when: 'You are choosing how people will connect',
    minutes: 5,
    doodle: 'twodoors',
    services: ['cyberark-implementation', 'privilege-cloud-migration'],
  },
  {
    slug: 'why-sia-does-not-replace-the-cpm',
    title: 'Why SIA Does Not Replace the CPM',
    summary:
      'One controls who gets in, the other changes the passwords. What still needs a change plan, even with zero standing privilege.',
    topic: 'Engineer to engineer',
    when: 'Somebody asks why you still change passwords',
    minutes: 4,
    doodle: 'keyanddoor',
    services: ['cyberark-implementation'],
  },
  {
    slug: 'cpm-and-srs-explained',
    title: 'CPM and SRS: Who Changes the Password Now?',
    summary:
      'The same job, done from your server or from the cloud. What is the same, what is different, and what surprises people.',
    topic: 'Engineer to engineer',
    when: 'You hear “SRS” and want to know what it means for you',
    minutes: 4,
    doodle: 'twogears',
    services: ['privilege-cloud-migration', 'cyberark-health-check'],
  },
  {
    slug: 'what-a-connector-server-does',
    title: 'What Does a Connector Server Actually Do?',
    summary:
      'One word for six programs. What each one does, what stops without it, and why two is the smallest number.',
    topic: 'Engineer to engineer',
    when: 'You look after connector servers, or are about to build one',
    minutes: 4,
    doodle: 'connector',
    services: ['privilege-cloud-migration', 'cyberark-managed-service'],
  },
  {
    slug: 'tunnel-less-connector-architecture',
    title: '“Tunnel-less”: The New Connector Architecture Explained',
    summary:
      'What Secure Tunnel was really for, what replaces it, and what to check before you remove it.',
    topic: 'Engineer to engineer',
    when: 'Your diagram still shows a Secure Tunnel',
    minutes: 4,
    doodle: 'tunnel',
    services: ['privilege-cloud-migration'],
  },
  {
    slug: 'why-the-connector-only-calls-out',
    title: 'Why the Connector Only Calls Out, Yet Traffic Goes Both Ways',
    summary:
      'No inbound port from the internet, and still a secure conversation in both directions. How to explain it to the firewall team.',
    topic: 'Engineer to engineer',
    when: 'The security team asks which ports you need',
    minutes: 4,
    doodle: 'phone',
    services: ['privilege-cloud-migration', 'cyberark-implementation'],
  },
  {
    slug: 'cyberark-is-now-idira',
    title: 'CyberArk Is Now Idira: What Changes, the New Names and the New Owner',
    summary:
      'Every product with its old and new name, what stays the same, and what to ask Palo Alto Networks.',
    topic: 'Names, licences and support',
    when: 'The name on your screen has changed, or a document uses one you do not know',
    minutes: 8,
    doodle: 'rename',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'idira-support-documents-training-community',
    title: 'Where to Find Idira Support, Documents, Licences and Training',
    summary:
      'The old CyberArk community has closed. Where each thing went, and what stops people at the door.',
    topic: 'Names, licences and support',
    when: 'You need a support case, a licence file or a manual',
    minutes: 4,
    doodle: 'signpost',
    services: ['cyberark-managed-service'],
  },
  {
    slug: 'stay-upgrade-or-move-to-the-cloud',
    title: 'Idira (CyberArk) Self-Hosted: Stay, Upgrade or Move to the Cloud?',
    summary:
      'Six questions that decide it. Then what a move to Privilege Cloud involves, what does not come across, and the days when no password changes.',
    topic: 'Move to the cloud',
    when: 'You have to choose between staying, upgrading and moving',
    minutes: 7,
    doodle: 'fork',
    services: ['privilege-cloud-migration', 'cyberark-upgrades', 'cyberark-for-banks'],
  },
  {
    slug: 'ten-questions-before-you-renew',
    title: 'Renewing Idira (CyberArk): What You Already Own, and Ten Questions to Ask',
    summary:
      'What each licence includes, what costs extra, and what a good answer from the supplier sounds like.',
    topic: 'Names, licences and support',
    when: 'Your renewal is coming, or somebody offers you an add-on',
    minutes: 6,
    doodle: 'questions',
    services: ['cyberark-health-check', 'cyberark-managed-service', 'cyberark-for-banks'],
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
  'i-cannot-connect-what-to-check': () => import('./i-cannot-connect-what-to-check'),
  'check-the-target-system-first': () => import('./check-the-target-system-first'),
  'sia-or-psm': () => import('./sia-or-psm'),
  'why-sia-does-not-replace-the-cpm': () => import('./why-sia-does-not-replace-the-cpm'),
  'cpm-and-srs-explained': () => import('./cpm-and-srs-explained'),
  'what-a-connector-server-does': () => import('./what-a-connector-server-does'),
  'tunnel-less-connector-architecture': () => import('./tunnel-less-connector-architecture'),
  'why-the-connector-only-calls-out': () => import('./why-the-connector-only-calls-out'),
  'cyberark-is-now-idira': () => import('./cyberark-is-now-idira'),
  'idira-support-documents-training-community': () =>
    import('./idira-support-documents-training-community'),
  'stay-upgrade-or-move-to-the-cloud': () => import('./stay-upgrade-or-move-to-the-cloud'),
  'ten-questions-before-you-renew': () => import('./ten-questions-before-you-renew'),
  'zero-standing-privilege-in-a-cyberark-setup': () =>
    import('./zero-standing-privilege-in-a-cyberark-setup'),
  'what-auditors-ask-about-privileged-access': () =>
    import('./what-auditors-ask-about-privileged-access'),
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
