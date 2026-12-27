import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'answer',
      text: 'Work from the person to the server: Safe, permissions, approval, cloud service, connector, target. Ask first whether it fails for one person, one account or everybody. That answer removes half the list.',
    },
    {
      kind: 'paragraph',
      text: '“I can’t connect” is not an error. It is the start of a short conversation. These checks are in the order that finds the cause fastest.',
    },
    { kind: 'heading', text: 'First question: who is affected?' },
    {
      kind: 'table',
      caption: 'What the answer tells you',
      head: ['It fails for', 'Start at'],
      rows: [
        ['One person, on every account', 'Their sign-in, their groups, their Safe membership'],
        ['Everybody, on one account', 'The account, its password, the target'],
        ['Everybody, on one group of servers', 'The connector or the firewall for that network'],
        ['Everybody, everywhere', 'The cloud service, or all the connectors in a pool'],
        ['Some of the time', 'One bad server in a pool'],
      ],
    },
    { kind: 'heading', text: 'The road a session takes' },
    {
      kind: 'diagram',
      caption: 'Check it from left to right',
      boxes: [
        { name: 'Person', text: 'Sign-in, Safe, approval' },
        { name: 'Cloud service', text: 'Status, policy' },
        { name: 'Connector', text: 'Running, connected' },
        { name: 'Target', text: 'Port, password' },
      ],
      arrows: [{ text: 'asks' }, { text: 'sends' }, { text: 'opens' }],
    },
    { kind: 'heading', text: 'The checks, in order' },
    {
      kind: 'steps',
      items: [
        {
          title: 'Can they see the account?',
          text: 'If not, they are not a member of the Safe, or they lack the “List accounts” permission. Look at the group in the directory, not only in the Safe.',
        },
        {
          title: 'Can they see it but not connect?',
          text: 'They need “Use accounts”. “Retrieve accounts” is a different right: it shows the password, and most people should not have it.',
        },
        {
          title: 'Is an approval waiting?',
          text: 'Look for a request. Check that the approver is still here, and that the time window has not passed.',
        },
        {
          title: 'Is somebody else using it?',
          text: 'An account that is checked out exclusively is locked until it comes back.',
        },
        {
          title: 'Is the cloud service healthy?',
          text: 'Read the vendor’s status page before you change anything on your side.',
        },
        {
          title: 'Is the connector connected?',
          text: 'Look at System Health, or at the connector page for SIA. It shows when each one was last heard from.',
        },
        {
          title: 'Does it fail from the connector itself?',
          text: 'Sign in to the connector server and open the same connection by hand. This one test tells you which side of the connector to look at.',
        },
        {
          title: 'Does the password still work?',
          text: 'Run a verify. If it fails, stop looking at the session and look at the target.',
        },
      ],
    },
    { kind: 'article', slug: 'check-the-target-system-first' },
    { kind: 'heading', text: 'When it is PSM' },
    {
      kind: 'table',
      caption: 'Messages and where they point',
      head: ['What you see', 'Look here'],
      rows: [
        [
          'PSMRD001E, disconnected',
          'The number after it is from Microsoft. Search for that one, and test RDP from the PSM server',
        ],
        [
          'PSMRD002E or PSMOS002E',
          'PSM could not copy its audit agent to the target. Check admin$ and IPC$ on the target',
        ],
        [
          'Timeout has expired',
          'The client is slow to start. The vendor suggests a longer timeout',
        ],
        [
          'Access denied',
          'Windows refused. The account may not be allowed to sign in over Remote Desktop',
        ],
        ['Works for administrators only', 'AppLocker, or the hardening on the PSM server'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'The vendor has a small tool called PSMchecker that looks at the PSM server for you. Run it before you open a case.',
    },
    { kind: 'heading', text: 'When it is SIA' },
    {
      kind: 'list',
      items: [
        'Use the Test button on the connector. It tries the target from there.',
        'Check that the policy includes this person, this target and this time of day.',
        'Check that the target is matched by the right connector pool, and that the pool has a live connector.',
        'For SSH from a terminal, the person needs port 22 outbound to the service, or the relay over 443.',
      ],
    },
    { kind: 'heading', text: 'What to write down before you call support' },
    {
      kind: 'list',
      items: [
        'The exact message and the time, with the time zone.',
        'The person, the account, the target and the connector server.',
        'What changed that day. Ask twice.',
        'Your region and tenant name.',
      ],
    },
    { kind: 'heading', text: 'Common mistakes' },
    {
      kind: 'list',
      items: [
        'Giving somebody more rights to see if it helps. It often does, and then nobody takes them back.',
        'Restarting the connector first. The cause disappears from the logs and comes back next week.',
        'Testing from your own laptop. Your road to the server is not the one the session takes.',
      ],
    },
  ],
  sources: [
    {
      title: 'Safe member permissions',
      url: 'https://docs.cyberark.com/manage/latest/en/privilege-cloud/privilege%20cloud/privcloud-manage-safe-members-permissions/',
    },
    {
      title: 'Troubleshoot connections',
      url: 'https://docs.cyberark.com/access/latest/en/privilege-cloud/privilege%20cloud/privcloud-connect-troubleshooting/',
    },
    {
      title: 'Check that a connector works',
      url: 'https://docs.cyberark.com/setup/latest/en/ispss-deployment/setup/dpa-connectors/',
    },
    {
      title: 'Restore a disconnected component',
      url: 'https://docs.cyberark.com/setup/latest/en/setup-space/health-maintenance/systemhealth-privcloud-restore-connectivity/',
    },
  ],
};
