import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Every Idira (CyberArk) self-hosted customer has the same three choices now. Stay where you are. Upgrade and keep running it yourself. Or move to the cloud version and let the vendor run the vault.',
    },
    {
      kind: 'paragraph',
      text: 'Each is right for somebody. This guide helps you find out which one is right for you, and how to defend it when you are asked.',
    },
    { kind: 'heading', text: 'Start with what is not true' },
    {
      kind: 'paragraph',
      text: '“Self-hosted is finished.” It is not. Version 15.2 has fixes and support until July 2029, and the long-term versions have dates of their own.',
    },
    {
      kind: 'paragraph',
      text: '“The cloud version is the same thing, somewhere else.” It is not that either. Some features do not exist there, and some of what you run stays with you.',
    },
    {
      kind: 'paragraph',
      text: '“We can decide later.” Only if you know the date when your current version stops getting security fixes. For some versions that date has passed, although support has not ended.',
    },
    { kind: 'heading', text: 'The three choices side by side' },
    {
      kind: 'table',
      caption: 'What each choice gives you and asks of you',
      head: ['', 'Stay', 'Upgrade', 'Move to the cloud'],
      rows: [
        [
          'What you gain',
          'Time, and no change for users',
          'Security fixes and years of support',
          'The vendor runs the vault and the web portal',
        ],
        [
          'What you still run',
          'Everything',
          'Everything',
          'Connector servers, integrations and the accounts themselves',
        ],
        [
          'Main effort',
          'Keeping it safe while it ages',
          'One project, repeated every year or two',
          'One large project, with new sign-in, scripts and connectors',
        ],
        ['What users notice', 'Nothing', 'Little', 'A new place to sign in, and some new habits'],
        [
          'Biggest risk',
          'A security flaw that nobody will fix',
          'A weekend that goes wrong',
          'Finding a missing feature halfway through',
        ],
        [
          'Good only if',
          'Your version still gets fixes',
          'You have people who can run it',
          'Your blockers are known and solved',
        ],
      ],
    },
    { kind: 'heading', text: 'Six questions that decide it' },
    {
      kind: 'paragraph',
      text: 'Answer these with the team that runs the platform, not only with the people who pay for it.',
    },
    {
      kind: 'paragraph',
      text: 'Does our version still get security fixes? If not, staying is not a choice. It is a delay, and it needs an end date.',
    },
    {
      kind: 'paragraph',
      text: 'What takes most of our time? If it is vault upgrades, backups and recovery tests, the cloud removes much of it. If it is onboarding, plugins and access requests, the cloud removes very little.',
    },
    {
      kind: 'paragraph',
      text: 'How many scripts talk to the vault? The interfaces differ in the cloud. Ten scripts are a task. Two hundred, written by people who have left, are a project.',
    },
    {
      kind: 'paragraph',
      text: 'How do our administrators sign in? Smart cards, some security keys and a few other methods do not carry over to recorded sessions in the cloud version. Check this one early. It can settle the question by itself.',
    },
    {
      kind: 'paragraph',
      text: 'What do our rules say about where secrets are kept? Ask legal, compliance and your regulator contact before the technical work begins. Not all regions offer every service.',
    },
    {
      kind: 'paragraph',
      text: 'Who will run this in three years? If your two experts could both leave, fewer servers to look after is worth a lot.',
    },
    { kind: 'heading', text: 'Reading the answers' },
    {
      kind: 'table',
      caption: 'Where the answers usually point',
      head: ['If this sounds like you', 'Look first at'],
      rows: [
        ['A version without fixes, and a small team', 'Upgrade now, then plan the cloud calmly'],
        [
          'A recent version, many old systems, many plugins',
          'Stay on a long-term version, or upgrade',
        ],
        ['Mostly cloud systems, few scripts, a small team', 'The cloud version'],
        ['Strict rules on where secrets are kept', 'Upgrade, and look again when the rules change'],
        [
          'Several separate vaults after a merger',
          'Combine and tidy first. The migration tool does not join separate vaults',
        ],
      ],
    },
    { kind: 'heading', text: 'You can also do a part of it' },
    {
      kind: 'paragraph',
      text: 'The choice is not all or nothing. A self-hosted vault can work with the cloud service for connections, so that people reach servers and databases through it with accounts from your own vault. It is a way to learn how the cloud service behaves, with a small group and a way back. Check the licence first.',
    },
    { kind: 'heading', text: 'If you stay' },
    { kind: 'paragraph', text: 'Staying is a decision only when somebody has written it down.' },
    {
      kind: 'list',
      items: [
        'The date when fixes stop for your version, and what you will do before it',
        'The last tested recovery, and the next one',
        'The operating systems underneath, which have end dates too',
        'The name of the person who owns the risk',
      ],
    },
    { kind: 'heading', text: 'If you upgrade' },
    {
      kind: 'paragraph',
      text: 'Aim for a version with years ahead of it, not for the next one up. Rehearse it on a copy. Then write down how long each step took, because you will do this again.',
    },
    { kind: 'heading', text: 'If you move' },
    {
      kind: 'paragraph',
      text: 'Settle the blockers before the contract. Test your most awkward application first, not the easiest. Plan for the days when no password changes while the data moves. And leave behind what nobody needs, because it all moves in one step.',
    },
    { kind: 'heading', text: 'The mistake we would avoid' },
    {
      kind: 'paragraph',
      text: 'Do not let one renewal date make the choice. A quote that ends on Friday is a reason to call the account team, not a reason to redesign your privileged access. Do the six questions first. If the answers point to the cloud, it will still be there next month.',
    },
  ],
  sources: [
    {
      title: 'End of life policy for self-hosted products',
      url: 'https://docs.cyberark.com/end-of-life-policy/latest/en/content/eol-self-hosted-products.htm',
    },
    {
      title: 'How the migration works, and what changes during it',
      url: 'https://docs.cyberark.com/setup/latest/en/setup-space/migrate/migratepam-intro/',
    },
    {
      title: 'Migration limitations',
      url: 'https://docs.cyberark.com/setup/latest/en/setup-space/migrate/migratepam-limitations/',
    },
    {
      title: 'How Secure Infrastructure Access works with a self-hosted vault',
      url: 'https://docs.cyberark.com/setup/latest/en/content/privileged-access/getstarted/learn-about-sia.htm',
    },
    {
      title: 'The Privilege Cloud shared responsibility model',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/understanding-the-idira-privilege-cloud-shared-responsibility/ba-p/1430332',
    },
  ],
};
