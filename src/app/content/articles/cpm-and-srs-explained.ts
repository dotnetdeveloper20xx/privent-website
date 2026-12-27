import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'answer',
      text: 'The CPM is software on your own server that changes passwords. SRS, the Secrets Rotation Service, does the same job from the cloud, through an agent on your connector servers. In Privilege Cloud, SRS is the direction. Self-hosted keeps the CPM.',
    },
    {
      kind: 'paragraph',
      text: 'Both change a password, check it and repair it. Both use the same kind of plugins. What changes is where the decisions are made, and what happens when a server stops.',
    },
    { kind: 'heading', text: 'How a password change travels' },
    {
      kind: 'diagram',
      caption: 'CPM: your server does the work',
      boxes: [
        { name: 'Vault', text: 'Says what is due' },
        { name: 'CPM server', text: 'Runs the plugin' },
        { name: 'Target', text: 'Changes it' },
      ],
      arrows: [{ text: 'job' }, { text: 'new password' }],
    },
    {
      kind: 'diagram',
      caption: 'SRS: the cloud decides, your connector does the work',
      boxes: [
        { name: 'Rotation service', text: 'In the cloud' },
        { name: 'Agent on a connector server', text: 'Runs the plugin' },
        { name: 'Target', text: 'Changes it' },
      ],
      arrows: [{ text: 'job' }, { text: 'new password' }],
    },
    {
      kind: 'paragraph',
      text: 'In both pictures the last step comes from inside your network. SRS does not reach into your data centre from the internet. The agent asks for work, does it and reports back.',
    },
    { kind: 'heading', text: 'Side by side' },
    {
      kind: 'table',
      caption: 'CPM and SRS compared',
      head: ['', 'CPM', 'SRS'],
      rows: [
        ['Runs on', 'Your Windows server', 'The cloud, with an agent on yours'],
        [
          'If one server stops',
          'A standby has to take over',
          'Other connectors in the pool carry on',
        ],
        [
          'Which one does the work',
          'The CPM assigned to the Safe',
          'Any connector in the right pool',
        ],
        ['Plugins', 'Installed by you', 'Sent to the connector the first time they are needed'],
        ['Status', 'Seen after the fact', 'Shown as it happens'],
        ['Account groups', 'Yes', 'Yes'],
        ['Dual accounts and rotational groups', 'Yes', 'No'],
        ['Passwords split between two people', 'Yes', 'Those accounts are not rotated'],
      ],
    },
    { kind: 'heading', text: 'The words: change, verify, reconcile' },
    {
      kind: 'steps',
      items: [
        {
          title: 'Verify',
          text: 'Signs in with the password from the vault. It changes nothing, so it is the safest first test.',
        },
        {
          title: 'Change',
          text: 'Signs in with the old password and sets a new one. The old one has to be right.',
        },
        {
          title: 'Reconcile',
          text: 'Uses a second, stronger account to set a new password. This is the repair, when the old one is lost.',
        },
      ],
    },
    {
      kind: 'paragraph',
      text: 'When a change fails, run a verify first. If the verify passes, the password is right and the problem is the rules or the rights on the target. If it fails, look at the sign-in.',
    },
    { kind: 'heading', text: 'Four things that surprise people' },
    {
      kind: 'list',
      items: [
        'After check-in, SRS leaves the password as it was unless one-time passwords are on. With the CPM, teams are used to seeing it change.',
        'A plugin that you edit on a connector stays only on that machine. The vendor wants changed plugins sent through support, so that every connector gets the same one.',
        'The software that plugins need is installed for you. Patching it afterwards is your job.',
        'Bulk actions go through the REST API. There is no button for them.',
      ],
    },
    { kind: 'heading', text: 'How to know which one you have' },
    {
      kind: 'paragraph',
      text: 'Open System Health in Privilege Cloud and look at your components. If you see CPM servers connected and doing work, you are on the CPM. The vendor sends an email when your tenant can move, and the move cannot be undone.',
    },
    { kind: 'article', slug: 'cpm-to-secrets-rotation-no-way-back' },
    { kind: 'heading', text: 'Common mistakes' },
    {
      kind: 'list',
      items: [
        'One connector server in the pool. The vendor recommends two for rotation, and with one you have no spare.',
        'A pool where the servers do not have the same network access. Then the same account works in the morning and fails in the afternoon.',
        'Moving before you know which applications use dual accounts.',
      ],
    },
  ],
  sources: [
    {
      title: 'From the CPM to the Secrets Rotation Service',
      url: 'https://docs.cyberark.com/setup/latest/en/ispss-deployment/privilege%20cloud/privcloud-cpm-to-srs-about/',
    },
    {
      title: 'How the Secrets Rotation Service works',
      url: 'https://docs.cyberark.com/manage/latest/en/privilege-cloud/privilege%20cloud/privcloud-srs-architecture/',
    },
    {
      title: 'Secrets rotation limitations',
      url: 'https://docs.cyberark.com/manage/latest/en/privilege-cloud/privilege%20cloud/privcloud-srs-limitations/',
    },
  ],
};
