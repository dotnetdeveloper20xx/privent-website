import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Version 15.2 removes two connectors from PSM: PSM-AS400 and PSM-OS390. They open recorded sessions to IBM i and to z/OS mainframes. In many banks and insurers, those are the systems that matter most.',
    },
    {
      kind: 'paragraph',
      text: 'The release notes say the two connectors are no longer in the package and do not work. Their advice to customers who strictly need them is short: do not upgrade PSM.',
    },
    {
      kind: 'paragraph',
      text: 'That is honest, but it is not a plan. These are the choices as we see them.',
    },
    { kind: 'heading', text: 'First, find out whether you use them' },
    {
      kind: 'list',
      items: [
        'Search your platforms for the two connector names, including platforms that were copied and renamed.',
        'Look at the session recordings for the last year. Who used them, how often, and for what?',
        'Ask the mainframe team how they connect today. You may find they never stopped using their own terminal program.',
      ],
    },
    { kind: 'paragraph', text: 'If nobody has used them for a year, remove them and move on.' },
    {
      kind: 'paragraph',
      text: 'Password changes are a separate matter. The notice is about sessions through PSM, not about the plugins that rotate passwords on these systems. They have their own trap, described next.',
    },
    { kind: 'heading', text: 'The password plugin for IBM i needs attention too' },
    {
      kind: 'paragraph',
      text: 'IBM i 7.5 needs version 21.0.1 or later of the AS400 plugin. Installing it is not enough. In the platform, two settings have to point to the new plugin.',
    },
    {
      kind: 'table',
      caption: 'The two settings to change on every copy of the platform',
      head: ['Setting', 'New value'],
      rows: [
        ['ExeName', 'CANetPluginInvoker.exe'],
        ['DllName', 'CyberArk.Extensions.Plugin.PMAS400.dll'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Do it on every platform that was copied from the original. Those copies are the ones people forget, and the ones that fail.',
    },
    { kind: 'heading', text: 'Choice 1: wait on 14.6' },
    {
      kind: 'paragraph',
      text: 'Version 14.6 is a long-term release, and the vendor writes fixes for it until June 2028. If you are there already, it looks like the natural place to wait.',
    },
    {
      kind: 'paragraph',
      text: 'There is a catch if you want to hold back only PSM and upgrade the rest. The vendor’s policy says that fixes for a long-term version need all components on that same version. A 15.2 Vault with a 14.6 PSM may run, but ask in writing whether PSM would still get its fixes. Do not find out during an incident.',
    },
    { kind: 'paragraph', text: 'Waiting is fine, as long as it has an end date.' },
    { kind: 'heading', text: 'Choice 2: build your own connector' },
    {
      kind: 'paragraph',
      text: 'PSM can launch other programs through a custom connector. In principle, that means you can wrap the terminal program your mainframe team already uses. You would then own it: its script, its settings, its testing with every upgrade.',
    },
    {
      kind: 'paragraph',
      text: 'Plan for the difficult parts. Terminal screens differ between systems. The sign-in has to be typed for the user without showing the password. The program must be on PSM’s list of allowed programs, and it needs a licence and an owner.',
    },
    { kind: 'heading', text: 'Choice 3: use a supported connector to reach it' },
    {
      kind: 'paragraph',
      text: 'Some teams already manage these systems from a Windows server or a web console. If yours do, a normal recorded session to that server may cover most of the work. The recording shows the screen, but you lose the direct link between a session and one mainframe account, so check that your auditors accept it.',
    },
    { kind: 'heading', text: 'What not to do' },
    {
      kind: 'paragraph',
      text: 'Do not let people connect directly for a while. Temporary access to a mainframe, with no recording and a shared password, is the finding every auditor remembers.',
    },
    { kind: 'heading', text: 'A simple way to decide' },
    {
      kind: 'table',
      caption: 'Which choice fits',
      head: ['Your situation', 'Where to start'],
      rows: [
        ['Nobody has used the connectors for a year', 'Remove them and upgrade'],
        ['A few people, a few times a month', 'A supported connector to a management server'],
        ['Daily work on critical systems', 'Stay on 14.6 for now, and build and test a connector'],
        [
          'Already on 15.0',
          'Do not wait there. It gets no more fixes, so solve this first and then go to 15.2',
        ],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Whichever you choose, test it with a real operator doing real work. A connection that opens is not the same as a connection people can work in.',
    },
  ],
  sources: [
    {
      title: 'Release notes for version 15.2',
      url: 'https://docs.cyberark.com/pam-self-hosted/latest/en/content/release%20notes/rn-whatsnew15-2.htm',
    },
    {
      title: 'End of life policy for self-hosted products',
      url: 'https://docs.cyberark.com/end-of-life-policy/latest/en/content/eol-self-hosted-products.htm',
    },
    { title: 'What’s new in Idira', url: 'https://docs.cyberark.com/whats-new/latest/en/' },
    {
      title: 'Configure a custom universal connector',
      url: 'https://docs.cyberark.com/plugins-pam-sh/latest/en/pam-sh/pasimp/psm_configure_universal_connector/',
    },
  ],
};
