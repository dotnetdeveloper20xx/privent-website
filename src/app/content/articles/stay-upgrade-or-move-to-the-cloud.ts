import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Every Idira (CyberArk) self-hosted customer has the same three choices now. Stay where you are. Upgrade and keep running it yourself. Or move to the cloud version and let the vendor run the vault.',
    },
    {
      kind: 'paragraph',
      text: 'Each is right for somebody. This guide helps you find out which one is right for you, and shows what a move really involves: what stops working, and the days when passwords do not change.',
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
    { kind: 'heading', text: 'If you move: what you hand over, and what stays yours' },
    {
      kind: 'paragraph',
      text: 'In the SaaS version the vendor runs and upgrades the vault and the web portal. Reports are gathered in one place and threat detection is built in. For a team that dreads vault upgrades, that is a real gain.',
    },
    {
      kind: 'paragraph',
      text: 'The connector servers stay on your side. You install them, patch them, secure them, open the firewall routes and buy the Remote Desktop licences for sessions. Connections to your directory, load balancer and SIEM are yours as well.',
    },
    {
      kind: 'paragraph',
      text: 'So is the most valuable part: which systems are onboarded, who may use them, and the reconcile accounts that repair a password when it goes wrong. No vendor can decide those for you.',
    },
    { kind: 'heading', text: 'What stops working after a move' },
    {
      kind: 'paragraph',
      text: 'This is where plans slip. According to the vendor’s own pages, these need attention:',
    },
    {
      kind: 'table',
      caption: 'What does not come with you',
      head: ['If you use this today', 'In Privilege Cloud'],
      rows: [
        [
          'PACLI, or the Export Vault Data tool',
          'Not available. Scripts and reports need a new home',
        ],
        [
          'The REST API',
          'Signing in, users and discovery work differently, and some fields are now required',
        ],
        [
          'Permissions on single accounts in a safe',
          'Not supported. Move those accounts to safes without it before you migrate',
        ],
        ['On-Demand Privileges Manager', 'Not available. The vendor points to other products'],
        [
          'The Master user',
          'Not available. Recovery goes through support, or an emergency role you set up',
        ],
        [
          'Users, single sign-on and automatic provisioning',
          'Set up again in the platform’s identity service',
        ],
        [
          'Files of any kind stored in the vault',
          'Only keys and certificates. Other files need another place',
        ],
        [
          'Smart cards, DUO, FIDO2 or a QR code when connecting through PSM',
          'Not supported after the move',
        ],
        ['Complicated LDAP queries for groups', 'Need a role made by hand'],
        [
          'Privileged Threat Analytics',
          'Its history does not move. The platform has its own detection',
        ],
        ['Your own web address for the portal', 'Not carried over by the migration'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Read the row about sign-in methods twice if your administrators use smart cards. It can turn a technical move into a change for every one of them.',
    },
    { kind: 'heading', text: 'How the guided move works' },
    {
      kind: 'paragraph',
      text: 'The move runs on a copy, not on your live vault. You set up a separate recovery Vault for it, and the vendor strongly recommends not using the one you depend on. The tool exports from that copy, encrypts it and uploads it from a second server.',
    },
    {
      kind: 'paragraph',
      text: 'The workflow checks readiness, shows progress and moves files between the two servers for you. It is not a self-service button, though. The vendor’s guide expects its own services team or a certified partner to run the project with you.',
    },
    {
      kind: 'table',
      caption: 'Requirements that surprise people',
      head: ['Item', 'What the vendor asks for'],
      rows: [
        ['PVWA', 'Version 12.1 or later'],
        ['Recovery Vault used for the export', 'Version 12.2 to 15.0'],
        ['Upload server', 'Windows Server 2022'],
        ['Directory groups', 'Security groups, global or universal'],
        ['Components', 'New CPM and PSM servers. The old ones must not be reused'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'The second row needs a question if you have just upgraded to 15.2. The page stops at 15.0. Ask for the current list in writing before you plan both.',
    },
    { kind: 'heading', text: 'The days nobody mentions' },
    {
      kind: 'paragraph',
      text: 'While the move runs, the CPM is switched off everywhere. No password changes. No new accounts or safes. No one-time passwords, and no exclusive access. Anything you change in the old system after the export does not reach the new one.',
    },
    {
      kind: 'paragraph',
      text: 'The vendor says the upload and import normally take a day or more, and can take three. Add the hours for the export, and more time to deploy and test the new servers.',
    },
    {
      kind: 'paragraph',
      text: 'So plan for a freeze, and tell people. Ask your auditor in advance how to record a few days without rotation. If you promise that every password changes daily, that promise will be broken for a weekend, and it is better to say so first.',
    },
    { kind: 'heading', text: 'What to leave behind on purpose' },
    {
      kind: 'paragraph',
      text: 'The move takes the whole vault in one step. You cannot take half, and you cannot do it in batches. So tidy up before, not after: safes nobody opens, accounts for servers that no longer exist, plugins nobody can explain.',
    },
    {
      kind: 'paragraph',
      text: 'Decide about history as well. Deleted accounts and old password versions are not moved unless you ask. Session recordings are optional, limited to the most recent 2 TB, and cannot be moved from outside storage. The default for audit logs is six months. If your rules say seven years, you need to keep the old records readable somewhere.',
    },
    { kind: 'heading', text: 'Do not carry an old problem with you' },
    {
      kind: 'paragraph',
      text: 'Two parts of Privilege Cloud are themselves being replaced. PSM for SSH ends on 31 August 2027, so design without it. The CPM is giving way to the Secrets Rotation Service, but today you still have to migrate with the CPM and change over later.',
    },
    { kind: 'heading', text: 'Five questions before you agree a date' },
    {
      kind: 'list',
      items: [
        'Which scripts, reports and integrations touch the vault today, and who owns each one?',
        'Which safes rely on permissions set on single accounts?',
        'How do people sign in to a session today, and does that method survive the move?',
        'Which plugins and connections did we make ourselves, and have they been tested on the new platform?',
        'If the service or your link to it is unavailable, how do you reach your most critical systems?',
      ],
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
    {
      title: 'Migrate from PAM self-hosted to Privilege Cloud',
      url: 'https://docs.cyberark.com/setup/latest/en/setup-space/migrate/migratepam-pam-to-pcloud/',
    },
    {
      title: 'What’s new in the migration',
      url: 'https://docs.cyberark.com/setup/latest/en/setup-space/migrate/migratepam-whatsnew/',
    },
    {
      title: 'Differences between PAM self-hosted and SaaS',
      url: 'https://live.paloaltonetworks.com/t5/pam-saas-articles/differences-in-solution-approaches-between-pam-self-hosted-and/ta-p/1427196',
    },
  ],
};
