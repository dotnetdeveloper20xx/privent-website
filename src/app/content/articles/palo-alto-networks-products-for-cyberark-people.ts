import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Sooner or later somebody will say Strata, Prisma or Cortex in a meeting and look at you, because you are the Idira (CyberArk) person and it is all one company now. This is the map, drawn from where you stand.',
    },
    {
      kind: 'paragraph',
      text: 'For each product we answer the same two questions. What is it? And where does it meet privileged access?',
    },
    { kind: 'heading', text: 'The map' },
    {
      kind: 'table',
      caption: 'The main products, from the point of view of the vault',
      head: ['Product', 'What it does', 'Where it meets you'],
      rows: [
        [
          'PAN-OS firewalls and Panorama',
          'Decide which traffic may pass. Panorama manages many of them',
          'Their administrator accounts belong in your vault',
        ],
        [
          'GlobalProtect and Prisma Access',
          'Remote access for staff, from your own firewalls or from the cloud',
          'They ask an identity service who the user is',
        ],
        [
          'Prisma Browser',
          'A browser the company controls, also for devices it does not own',
          'A route for suppliers and contractors',
        ],
        [
          'Cortex XDR',
          'Watches laptops and servers for attacks',
          'Can work with Endpoint Privilege Manager to remove rights',
        ],
        [
          'Cortex XSIAM',
          'The security team’s main screen, where events come together',
          'Takes in the audit records of the Idira platform',
        ],
        [
          'Cortex Cloud',
          'Finds weak settings and risky rights in the cloud',
          'Shows you which cloud rights are too wide',
        ],
        [
          'Prisma AIRS',
          'Protects AI applications and agents',
          'Uses Idira for the identity of the agents',
        ],
        [
          'Next-Generation Trust Security',
          'Manages certificates and keys. Once Venafi',
          'Renews the certificates your platform depends on',
        ],
        ['Unit 42', 'Researchers and incident response', 'You may meet them on a bad day'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'You will also see the word Strata. It is the family name for the firewall side, and Strata Cloud Manager is its management console.',
    },
    { kind: 'heading', text: 'Where the join is real today' },
    {
      kind: 'paragraph',
      text: 'Sales pictures connect every box to every other box. These are the connections we could find on an official page.',
    },
    {
      kind: 'paragraph',
      text: 'Audit records to Cortex XSIAM. A certified integration sends the audit records of the Idira platform to XSIAM. There, a privileged session can be seen next to what happened on the computer and the network. It needs the platform’s audit service. If you are self-hosted, you send events from the vault to your SIEM as before.',
    },
    {
      kind: 'paragraph',
      text: 'Endpoint Privilege Manager with Cortex XDR and XSIAM. When something looks wrong on a computer, the security team can cut the rights of the account and leave the machine working. The public summary does not list the licences it needs, so ask.',
    },
    {
      kind: 'paragraph',
      text: 'Identity with Prisma Access. A certified integration lets Idira’s workforce sign-in provide the user, the groups and the second factor for remote access, through a service called Cloud Identity Engine.',
    },
    {
      kind: 'paragraph',
      text: 'Agents with Prisma AIRS. AI agents get an identity and short-lived access from Idira, and a gateway checks each request. The vendor describes this as a first phase.',
    },
    { kind: 'heading', text: 'Two names that sound the same' },
    {
      kind: 'paragraph',
      text: 'Expect confusion about threat detection. Idira has Threat Detection and Response. Cortex has its own product for identity threats, called ITDR. And self-hosted customers have Privileged Threat Analytics.',
    },
    {
      kind: 'paragraph',
      text: 'They look at different things. The Idira and self-hosted products watch how privileged accounts and sessions are used. The Cortex product looks for attacks on identities across the whole company. If a supplier offers you one, ask what it sees that the one you own does not.',
    },
    { kind: 'heading', text: 'What this means for your own work, whoever makes your firewall' },
    { kind: 'paragraph', text: 'You can improve three things without buying anything.' },
    {
      kind: 'list',
      items: [
        'Put the firewall administrators in the vault. PAN-OS and Panorama accounts are as powerful as domain administrators, and they are often left with the network team. The vault does not care which brand the firewall is.',
        'Make sure you can reach the vault when the VPN is down. If remote access and privileged access depend on each other, one failure takes both.',
        'Send vault events to the security team, whichever tool they use. Agree which five events should wake somebody up.',
      ],
    },
    {
      kind: 'table',
      caption: 'Five events worth an alert',
      head: ['Event', 'Why'],
      rows: [
        [
          'A sign-in with the Vault’s built-in administrator or Master user',
          'It should almost never happen',
        ],
        [
          'A password retrieved from the safe for emergencies',
          'Somebody should know why within minutes',
        ],
        [
          'A change to who can open a critical safe',
          'Quiet changes here come before loud ones elsewhere',
        ],
        ['Password changes failing for many accounts at once', 'A fault, or somebody interfering'],
        ['A privileged session at a time this person never works', 'It may be nothing. Ask'],
      ],
    },
    { kind: 'heading', text: 'If somebody offers you the whole platform' },
    {
      kind: 'paragraph',
      text: 'A single supplier can mean fewer gaps and one phone number. It can also mean that you replace good products for the sake of a neat picture. Ask three questions.',
    },
    {
      kind: 'list',
      items: [
        'Which problem of ours does this connection solve? Name the last incident where it would have helped.',
        'Does it work with the products we already own, or only with yours?',
        'Can we see it run in our own environment, with our own data, before we sign?',
      ],
    },
    {
      kind: 'paragraph',
      text: 'If the answers are good, the combination can be strong. If not, a well-run vault connected to the tools you have is worth more than a platform nobody has time to set up.',
    },
  ],
  sources: [
    {
      title: 'Products A to Z, Palo Alto Networks',
      url: 'https://www.paloaltonetworks.com/products/products-a-z',
    },
    {
      title: 'Idira audit records in Cortex XSIAM',
      url: 'https://marketplace.idira.pan.dev/integrations/palo-alto-networks-cortex-xsiam-security-analytics/',
    },
    {
      title: 'Cortex and Idira Endpoint Privilege Manager',
      url: 'https://www.paloaltonetworks.com/resources/techbriefs/cortex-and-idira-endpoint-privilege-manager',
    },
    {
      title: 'Cloud Identity Engine with Idira Identity',
      url: 'https://marketplace.idira.pan.dev/integrations/palo-alto-networks-cloud-identity-engine-with-idira-identity/',
    },
    {
      title: 'Idira Agent Identity Security in Prisma AIRS',
      url: 'https://www.paloaltonetworks.com/blog/identity-security/idira-agent-identity-security-now-ga-for-prisma-airs/',
    },
  ],
};
