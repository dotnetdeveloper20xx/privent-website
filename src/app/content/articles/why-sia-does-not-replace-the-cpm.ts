import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'answer',
      text: 'SIA controls who gets in. The CPM, or its cloud successor, changes the passwords. SIA never changes a password for you, so you need both jobs done.',
    },
    {
      kind: 'paragraph',
      text: 'The question comes up in almost every design: if nobody sees the password, and some sessions have no password at all, why keep changing them? The answer is that SIA protects the door it stands at. The account still exists behind it.',
    },
    { kind: 'heading', text: 'Two different jobs' },
    {
      kind: 'table',
      caption: 'Who does what',
      head: ['Job', 'SIA', 'CPM or Secrets Rotation Service'],
      rows: [
        ['Decides who may connect', 'Yes', 'No'],
        ['Opens and records the session', 'Yes', 'No'],
        ['Changes the password on the target', 'No', 'Yes'],
        ['Checks that the vault still has the right one', 'No', 'Yes'],
        ['Repairs a password that no longer matches', 'No', 'Yes'],
      ],
    },
    { kind: 'heading', text: 'What happens with a vaulted account' },
    {
      kind: 'diagram',
      caption: 'A vaulted session still depends on a good password',
      boxes: [
        { name: 'Vault', text: 'Holds the password' },
        { name: 'SIA', text: 'Opens the session' },
        { name: 'Target', text: 'Accepts it or not' },
      ],
      arrows: [{ text: 'gives it to' }, { text: 'signs in' }],
    },
    {
      kind: 'diagram',
      caption: 'Something has to keep the two the same',
      boxes: [
        { name: 'CPM or cloud service', text: 'Changes the password' },
        { name: 'Target', text: 'Same password' },
        { name: 'Vault', text: 'Same password' },
      ],
      arrows: [{ text: 'new password' }, { text: 'then stores it' }],
    },
    {
      kind: 'paragraph',
      text: 'If the password on the target and the one in the vault drift apart, SIA fails at the last step. It reports a sign-in problem. The cause is a rotation problem.',
    },
    { kind: 'heading', text: '“But we use zero standing privilege”' },
    {
      kind: 'paragraph',
      text: 'Then there is no vaulted password for that session. Three things remain.',
    },
    {
      kind: 'list',
      items: [
        'SIA needs a strong account to create the temporary user on Windows. That account lives in the vault, and its password must change like any other.',
        'Built-in accounts do not disappear. Every Windows server still has a local administrator, and every Linux server still has root.',
        'You still need a way in when the cloud or the connector is not there. The vendor’s advice is to keep emergency and critical accounts in the vault, and to rotate them.',
      ],
    },
    { kind: 'heading', text: 'Which accounts still need a change plan' },
    {
      kind: 'steps',
      items: [
        {
          title: 'Built-in accounts',
          text: 'Local administrator, root, and the default accounts of databases and devices.',
        },
        {
          title: 'Accounts that SIA itself uses',
          text: 'The strong accounts behind zero standing privilege. Losing one stops every session that needs it.',
        },
        {
          title: 'Emergency accounts',
          text: 'Test them. A password that changed last night but was never tried is a guess.',
        },
        {
          title: 'Service and application accounts',
          text: 'SIA is for people. Applications sign in by another road.',
        },
        {
          title: 'Everything SIA cannot reach',
          text: 'Network devices, web consoles and old systems stay with PSM and rotation.',
        },
      ],
    },
    { kind: 'heading', text: 'What can really get simpler' },
    {
      kind: 'paragraph',
      text: 'Once a group of servers uses zero standing privilege, the personal administrator accounts on those servers have no purpose. Remove them. Fewer accounts means fewer password changes, fewer failures and a shorter access review. That is the real gain, and it is worth more than a tidier diagram.',
    },
    { kind: 'heading', text: 'Common mistakes' },
    {
      kind: 'list',
      items: [
        'Switching off rotation for a server group on the day SIA goes live.',
        'Leaving the old administrator accounts in place, so that the back door stays open.',
        'Letting a firewall rule allow RDP and SSH from everywhere. If people can go around SIA, they will.',
        'Looking for the fault in SIA when the vault has the wrong password. Run a check on the account first.',
      ],
    },
  ],
  sources: [
    {
      title: 'Learn about Secure Infrastructure Access',
      url: 'https://docs.cyberark.com/setup/latest/en/privileged-access/getstarted/learn-about-sia/',
    },
    {
      title: 'Best practices for SIA',
      url: 'https://live.paloaltonetworks.com/t5/-/-/ba-p/1430390',
    },
    {
      title: 'Change, verify and reconcile passwords',
      url: 'https://docs.cyberark.com/manage/latest/en/privilege-cloud/privilege%20cloud/privcloud-accounts-manage-passwords/',
    },
  ],
};
