import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'answer',
      text: 'A connector server is a machine in your network that does the work the cloud cannot do from outside: open sessions, change passwords and read your directory. The cloud decides. The connector carries it out.',
    },
    {
      kind: 'paragraph',
      text: '“Connector” is one word for several programs. When somebody says that the connector is down, the first question is which one.',
    },
    { kind: 'heading', text: 'What can run on it' },
    {
      kind: 'table',
      caption: 'The programs behind the word',
      head: ['Program', 'What it does', 'What stops without it'],
      rows: [
        ['PSM', 'Opens and records Windows, web and application sessions', 'Sessions through PSM'],
        ['CPM', 'Changes passwords, if you have not moved to SRS', 'Password changes'],
        ['PSM for SSH', 'Carries SSH sessions, on a Linux machine', 'SSH from a terminal'],
        ['Identity Connector', 'Talks to Active Directory', 'Sign-in with directory accounts'],
        ['SIA connector', 'Carries SIA sessions', 'SIA to that network'],
        [
          'Connector Management agent',
          'Installs, updates and watches the others, and does the work for SRS and discovery',
          'Updates, and rotation with SRS',
        ],
      ],
    },
    { kind: 'heading', text: 'Where it stands' },
    {
      kind: 'diagram',
      caption: 'The connector is the middle, and it is yours',
      boxes: [
        { name: 'IDIRA cloud', text: 'Policies and vault' },
        { name: 'Connector server', text: 'In your network' },
        { name: 'Targets', text: 'Servers, databases, directory' },
      ],
      arrows: [{ text: 'over 443 and 1858' }, { text: 'target ports' }],
    },
    {
      kind: 'paragraph',
      text: 'It starts every connection to the cloud itself. Nothing needs to be opened from the internet towards it.',
    },
    { kind: 'article', slug: 'why-the-connector-only-calls-out' },
    { kind: 'heading', text: 'Pools, and why two is the smallest number' },
    {
      kind: 'paragraph',
      text: 'A pool is a group of connectors that can all reach the same targets. For SIA and SRS the cloud picks one of them for each job. For PSM you usually put a load balancer in front. With two, you can patch one in the afternoon. With one, every patch is an outage.',
    },
    {
      kind: 'paragraph',
      text: 'The important word is “same”. If one server in the pool has a firewall rule that the other does not have, the result is a fault that comes and goes. It is one of the hardest to find.',
    },
    { kind: 'heading', text: 'What can share a machine' },
    {
      kind: 'list',
      items: [
        'PSM and the Identity Connector can share one.',
        'The vendor recommends a separate machine for the SIA connector.',
        'PSM needs Remote Desktop licences. The SIA connector does not.',
        'PSM for SSH needs Linux, so it is always a separate machine.',
      ],
    },
    { kind: 'heading', text: 'Look after it like a domain controller' },
    {
      kind: 'steps',
      items: [
        {
          title: 'Treat it as the most sensitive tier',
          text: 'Privileged sessions and passwords pass through it. Whoever controls it controls a lot.',
        },
        {
          title: 'Limit who signs in',
          text: 'Few people, with their own accounts, and no daily work on it.',
        },
        {
          title: 'Watch the disk',
          text: 'Session recordings wait there before they are uploaded. A full disk stops sessions.',
        },
        {
          title: 'Leave the hardening in place',
          text: 'AppLocker and the policies that the installer sets are there for a reason. When a group policy removes them, things break slowly.',
        },
        {
          title: 'Check the Windows version',
          text: 'Windows Server 2016 is not supported for PSM and CPM from 12 January 2027.',
        },
        {
          title: 'Keep a list',
          text: 'For each server: its programs, its pool and what stops when it stops.',
        },
      ],
    },
    { kind: 'heading', text: 'Common mistakes' },
    {
      kind: 'list',
      items: [
        'Adding a second server for safety and leaving it out of the pool.',
        'Moving a server to another part of the directory, where a different group policy breaks PSM.',
        'Letting the security tools scan or block the PSM folders without the vendor’s list of exceptions.',
        'Checking only whether the machine is up. It can answer a ping while the service is stopped.',
      ],
    },
  ],
  sources: [
    {
      title: 'Privilege Cloud architecture in detail',
      url: 'https://docs.cyberark.com/setup/latest/en/privilege-cloud/privilege%20cloud/privcloud-detailed-architecture/',
    },
    {
      title: 'Introduction to Connector Management',
      url: 'https://docs.cyberark.com/setup/latest/en/connector-management/cm_introduction/',
    },
    {
      title: 'Restore a disconnected component',
      url: 'https://docs.cyberark.com/setup/latest/en/setup-space/health-maintenance/systemhealth-privcloud-restore-connectivity/',
    },
  ],
};
