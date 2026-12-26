import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'The case for moving privileged access to SaaS is easy to make. Somebody else upgrades the vault. What gets less attention is the list of things that do not come with you, and the days when passwords stop changing while you move.',
    },
    {
      kind: 'paragraph',
      text: 'There is now a guided workflow inside the portal for the move itself. Here is what it does, what it does not, and what to settle before you agree a date.',
    },
    { kind: 'heading', text: 'What you no longer have to do' },
    {
      kind: 'paragraph',
      text: 'In the SaaS version the vendor runs and upgrades the vault and the web portal. Reports are gathered in one place and threat detection is built in. For a team that dreads vault upgrades, that is a real gain.',
    },
    { kind: 'heading', text: 'What is still yours' },
    {
      kind: 'paragraph',
      text: 'The connector servers stay on your side. You install them, patch them, secure them, open the firewall routes and buy the Remote Desktop licences for sessions. Connections to your directory, load balancer and SIEM are yours as well.',
    },
    {
      kind: 'paragraph',
      text: 'So is the most valuable part: which systems are onboarded, who may use them, and the reconcile accounts that repair a password when it goes wrong. No vendor can decide those for you.',
    },
    { kind: 'heading', text: 'What stops working' },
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
    { kind: 'heading', text: 'Five questions to answer first' },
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
    { kind: 'heading', text: 'Do not carry an old problem with you' },
    {
      kind: 'paragraph',
      text: 'Two parts of Privilege Cloud are themselves being replaced. PSM for SSH ends on 31 August 2027, so design without it. The CPM is giving way to the Secrets Rotation Service, but today you still have to migrate with the CPM and change over later.',
    },
  ],
  sources: [
    {
      title: 'Migrate from PAM self-hosted to Privilege Cloud',
      url: 'https://docs.cyberark.com/setup/latest/en/setup-space/migrate/migratepam-pam-to-pcloud/',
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
      title: 'What’s new in the migration',
      url: 'https://docs.cyberark.com/setup/latest/en/setup-space/migrate/migratepam-whatsnew/',
    },
    {
      title: 'Differences between PAM self-hosted and SaaS',
      url: 'https://live.paloaltonetworks.com/t5/pam-saas-articles/differences-in-solution-approaches-between-pam-self-hosted-and/ta-p/1427196',
    },
    {
      title: 'The Privilege Cloud shared responsibility model',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/understanding-the-idira-privilege-cloud-shared-responsibility/ba-p/1430332',
    },
  ],
};
