import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Vendor documents are written by many people over many years, so pages drift apart. Usually it does not matter. In these four cases it could cost you an evening.',
    },
    {
      kind: 'paragraph',
      text: 'We report what each page said when we compared them. We have not tested which is right, and any of them may have been corrected since. The method at the end is the part that lasts.',
    },
    { kind: 'heading', text: '1. Unix accounts: which setting, and how many?' },
    {
      kind: 'paragraph',
      text: 'Version 20.1.0 of the Unix SSH platform needs to be told where two commands, su and sudo, live on the target server. Without that, password changes fail. The two pages differ on the names of the settings and on how many you need.',
    },
    {
      kind: 'table',
      caption: 'The Unix SSH platform, as described on two pages',
      head: ['', '15.2 release notes', 'Unix plugin page'],
      rows: [
        ['Names', 'SuCommandPath and SudoCommandPath', 'SuFullPath and SudoFullPath'],
        [
          'How many',
          'Add one of them to existing platforms',
          'Both must be filled in, for every action',
        ],
        ['Default', '/bin/su', '/bin/su and /bin/sudo'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'What to do: import the new platform into a test environment and look at the names it really contains. Then compare them with your existing platforms, above all the ones you copied and renamed. The plugin page gives error 8060 when the su path is missing and 8061 for sudo, so those are the codes to search for in your logs.',
    },
    { kind: 'heading', text: '2. Windows local accounts: can the reconcile account be local?' },
    {
      kind: 'paragraph',
      text: 'This is the plugin that manages Windows local accounts through WMI. The release notes describe strict new rules. The plugin’s own page is more relaxed on all three.',
    },
    {
      kind: 'table',
      caption: 'The Windows local accounts plugin, as described on two pages',
      head: ['', '15.2 release notes', 'Plugin page'],
      rows: [
        [
          'Reconcile account',
          'A domain user. Local accounts are not supported',
          'A domain user or a local user',
        ],
        ['Logon account', 'Required', 'Not needed'],
        [
          'Target address',
          'Full domain name only. An IP address no longer works',
          'Full domain name, but an IP address can be used',
        ],
      ],
    },
    {
      kind: 'paragraph',
      text: 'What to do: if you plan for the stricter version, you are safe either way. Count the accounts in this platform that are stored with an IP address, and those that use a local reconcile account. That number tells you how big the job could be. Machines outside the domain deserve a direct question to support.',
    },
    { kind: 'heading', text: '3. Endpoint Privilege Manager: when does the old console close?' },
    {
      kind: 'table',
      caption: 'The closing date of the standalone console, as described on two pages',
      head: ['Page', 'What it says'],
      rows: [
        ['Getting started with onboarding', 'You can use both consoles until 31 December 2026'],
        [
          'What’s new',
          'Limited from February or March 2027, depending on region. Closed everywhere on 1 May 2027',
        ],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Here the pages themselves give a good hint. The later notice says it replaces all the dates published before it. So the first page looks out of date, but we would still work to your region’s earlier date and not to the last one.',
    },
    { kind: 'heading', text: '4. PSM for SSH: is ticketing ready in the replacement?' },
    {
      kind: 'paragraph',
      text: 'PSM for SSH is being replaced in Privilege Cloud by a service called SIA for SSH. If your administrators have to give a ticket number before they connect, this one matters.',
    },
    {
      kind: 'table',
      caption: 'Ticketing in the replacement, as described on two pages',
      head: ['Page', 'What it says'],
      rows: [
        ['Questions and answers', 'Ticket checks set on the platform apply automatically'],
        [
          'Checklist for administrators',
          'Ticketing was still to come. Plan the switch for after it arrives',
        ],
      ],
    },
    {
      kind: 'paragraph',
      text: 'What to do: treat it as not ready until you have seen it work. Set up one test platform with your real ticketing system. Try a valid ticket, a closed one and no ticket at all.',
    },
    { kind: 'heading', text: 'How to protect yourself' },
    {
      kind: 'list',
      items: [
        'Read the release notes and the page for the feature. One alone is not enough.',
        'Note the day you read them. Pages change without a new version number.',
        'Trust the software over the page. A test environment settles most questions in ten minutes.',
        'When you open a support case, send both links. It is hard to give a vague answer to two pages that disagree.',
      ],
    },
    { kind: 'paragraph', text: 'Found another one? Tell us, and we will add it.' },
  ],
  sources: [
    {
      title: 'Release notes for version 15.2',
      url: 'https://docs.cyberark.com/pam-self-hosted/latest/en/content/release%20notes/rn-whatsnew15-2.htm',
    },
    {
      title: 'Unix plugin',
      url: 'https://docs.cyberark.com/plugins-pam-sh/latest/en/pam-sh/pasimp/plugin-unix/',
    },
    {
      title: 'Windows local accounts plugin, WMI',
      url: 'https://docs.cyberark.com/plugins-pam-sh/latest/en/pam-sh/pasimp/windows-local-accounts-with-wmi/',
    },
    {
      title: 'Getting started with onboarding for Endpoint Privilege Manager',
      url: 'https://docs.cyberark.com/epm/latest/en/content/admin/onboard-epm-to-ispss.htm',
    },
    {
      title: 'PSM for SSH migration: questions and answers',
      url: 'https://live.paloaltonetworks.com/t5/pam-saas-articles/upgrading-your-privilege-cloud-service-privilege-session-manager/ta-p/1432238',
    },
    {
      title: 'PSM for SSH migration: checklist for administrators',
      url: 'https://live.paloaltonetworks.com/t5/pam-saas-articles/psmp-sia-ssh-migration-admin-checklist/ta-p/1432252',
    },
    { title: 'What’s new in Idira', url: 'https://docs.cyberark.com/whats-new/latest/en/' },
  ],
};
