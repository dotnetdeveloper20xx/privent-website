import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'answer',
      text: 'When a password will not change, the answer is usually on the target: the port is closed, the account may not sign in that way, or the system refused the new password. Check those three before you touch the platform.',
    },
    {
      kind: 'paragraph',
      text: 'The platform only does what a person would do. It signs in, runs a command and reads the answer. So ask the simple question first: could you do this by hand, from that server, with that account?',
    },
    { kind: 'heading', text: 'What has to be true' },
    {
      kind: 'diagram',
      caption: 'Four things between the platform and a new password',
      boxes: [
        { name: 'CPM or connector', text: 'Starts here' },
        { name: 'Target', text: '2. sign-in allowed' },
        { name: 'Account', text: '4. rules accept it' },
      ],
      arrows: [{ text: '1. port open' }, { text: '3. right to change' }],
    },
    { kind: 'heading', text: 'The four checks' },
    {
      kind: 'steps',
      items: [
        {
          title: 'Can it be reached?',
          text: 'Test the port from the CPM or connector server. Name, port and firewall, in that order.',
        },
        {
          title: 'May this account sign in this way?',
          text: 'Many systems block root over SSH, or deny a service account from signing in over the network.',
        },
        {
          title: 'May it change the password?',
          text: 'Its own, or somebody else’s? Changing another account’s password needs more rights.',
        },
        {
          title: 'Will the system accept the new password?',
          text: 'Length, characters, history and minimum age. The platform’s rule must be inside the target’s rule.',
        },
      ],
    },
    { kind: 'heading', text: 'Which port for which system' },
    {
      kind: 'table',
      caption: 'Ports to test for password changes',
      head: ['System', 'Port'],
      rows: [
        ['Windows local accounts', '445, and others for some plugins'],
        ['Active Directory', '389 or 636, with 88 and 53'],
        ['Linux and Unix', '22'],
        ['Oracle', '1521'],
        ['Microsoft SQL Server', '1433'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'These are the usual ones. Your databases may listen somewhere else, so ask the owner.',
    },
    { kind: 'heading', text: 'Linux and Unix' },
    {
      kind: 'list',
      items: [
        'If root may not sign in over SSH, link a logon account. The platform signs in with that one, then becomes root.',
        'The logon account must not be expired. When it fails, the error seems to be about root.',
        'If the reconcile account uses sudo, the sudoers file has to allow exactly the commands the plugin runs.',
        'Password sign-in must be allowed for the accounts that use it. Some hardening guides turn it off.',
        'Read the code. 7378 means that a setting is missing, so the server was never the problem.',
      ],
    },
    { kind: 'heading', text: 'Windows' },
    {
      kind: 'list',
      items: [
        'A minimum password age on the server blocks a second change on the same day. A reconcile avoids it, because it resets the password.',
        'To reconcile a local account, the reconcile account must be a local administrator on that server.',
        'Newer versions of Windows block an old way of changing local passwords from a distance. If a plugin still uses it, change the plugin and not the server.',
        'Before you change a service account, list what uses it: services, scheduled tasks and application pools.',
      ],
    },
    { kind: 'heading', text: 'Change, verify or reconcile?' },
    {
      kind: 'table',
      caption: 'Which one to run, and when',
      head: ['You see', 'Run'],
      rows: [
        ['You want to know if the vault is right', 'Verify'],
        [
          'Verify passes, change fails',
          'Look at the rules and rights on the target, then change again',
        ],
        ['Verify fails, and somebody changed the password by hand', 'Reconcile'],
        ['Reconcile fails too', 'The reconcile account is the patient now. Verify that one'],
      ],
    },
    { kind: 'heading', text: 'Before you blame the platform' },
    {
      kind: 'paragraph',
      text: 'Look at how many accounts fail, not only at the one in the ticket. If forty Linux servers fail on the same night, they share a cause: an expired logon account, a new firewall rule, a changed password policy. Fix that once. Do not fix forty accounts.',
    },
    { kind: 'heading', text: 'Common mistakes' },
    {
      kind: 'list',
      items: [
        'Setting the password by hand to make the red mark go away. Now nobody knows which password is right.',
        'Using one reconcile account for everything. When it locks, everything stops.',
        'Automatic reconcile with a broken logon account. It changes good passwords again and again.',
        'Making the target’s rules weaker. Change the rule in the platform instead.',
      ],
    },
  ],
  sources: [
    {
      title: 'Ports for password management',
      url: 'https://docs.cyberark.com/setup/latest/en/ispss-deployment/pas%20sysreq/standard%20ports%20-%20cpm/',
    },
    {
      title: 'Linked accounts',
      url: 'https://docs.cyberark.com/manage/latest/en/privilege-cloud/pasimp/linked-pas-accounts/',
    },
    {
      title: 'Unix plugin: settings and error codes',
      url: 'https://docs.cyberark.com/plugins-privilege-cloud-standard/latest/en/privilege-cloud/pasimp/plugin-unix/',
    },
    {
      title: 'Windows local accounts',
      url: 'https://docs.cyberark.com/plugins-pam-sh/latest/en/pam-sh/pasimp/windows-local-accounts-with-wmi/',
    },
  ],
};
