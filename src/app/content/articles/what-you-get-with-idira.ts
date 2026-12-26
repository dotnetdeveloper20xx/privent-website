import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'The new name is free. Some of what it advertises is not. If you were a CyberArk SaaS customer before Idira, what you receive depends on the licence you already have.',
    },
    {
      kind: 'paragraph',
      text: 'This is how the vendor describes it, what it leaves out, and what to ask before a sales meeting.',
    },
    { kind: 'heading', text: 'First, find out which licence you have' },
    {
      kind: 'paragraph',
      text: 'The launch announcement sorts existing SaaS customers by the package they bought. The package name is on your order, and may not match what people call it in the office.',
    },
    {
      kind: 'table',
      caption: 'What existing SaaS customers get, according to the vendor',
      head: ['Your licence', 'You get at once', 'You would have to buy'],
      rows: [
        [
          'Traditional PAM (IT Standard)',
          'Better discovery, and the new interface',
          'Zero standing privilege. Protection for AI agents and machines',
        ],
        [
          'Modern PAM (IT Enterprise or Dev)',
          'Better discovery, zero standing privilege, and the new interface, at no added cost',
          'Protection for AI agents and machines',
        ],
        [
          'Workforce Access',
          'The new interface',
          'Zero standing privilege, privileged access, and protection for agents and machines',
        ],
        [
          'Secrets or Workload licences',
          'The announcement names nothing that comes automatically',
          'Privileged access and zero standing privilege',
        ],
      ],
    },
    {
      kind: 'paragraph',
      text: 'The difference between the first two rows is the one that matters most. Zero standing privilege is the main idea of the new platform. On one licence it is already yours. On the other it is an order form.',
    },
    {
      kind: 'paragraph',
      text: 'So check before you buy it. A team on the Modern package may own it today and not know.',
    },
    { kind: 'heading', text: 'What the words mean' },
    {
      kind: 'paragraph',
      text: 'Discovery is the search for accounts and rights you did not know about. The improvement is useful in the first week, because it shows you the gap between what is in the vault and what is out there.',
    },
    {
      kind: 'paragraph',
      text: 'Zero standing privilege means that access is created when somebody connects and removed when they finish. It needs setting up, system by system. Owning the licence is the easy part.',
    },
    {
      kind: 'paragraph',
      text: 'Protection for agents and machines covers the identities that are not people: AI agents, services, pipelines.',
    },
    { kind: 'heading', text: 'If you are self-hosted' },
    {
      kind: 'paragraph',
      text: 'The announcement talks about SaaS customers only. We found no matching list for self-hosted licences. Do not assume that you are included, or that you are not.',
    },
    {
      kind: 'paragraph',
      text: 'There are two things we can say from the documentation. The new name and look come with version 15.2. And you can connect a self-hosted vault to the cloud service called Secure Infrastructure Access, so that people reach Windows, Linux and databases through it with accounts from your own vault. Ask what licence that needs in your case.',
    },
    {
      kind: 'paragraph',
      text: 'You also have a small cloud tenant, even if you never asked for one. The vendor created these for self-hosted customers so that they can download software and licence files. Its activation email went to one named administrator. Find out who.',
    },
    { kind: 'heading', text: 'If you use Endpoint Privilege Manager, secrets or governance' },
    {
      kind: 'paragraph',
      text: 'These are products of their own, with their own licences. The table above does not settle them. Two points are worth checking:',
    },
    {
      kind: 'list',
      items: [
        'Endpoint Privilege Manager counts licences by the agents active in the last seven days once you have moved it to the shared platform. Compare that figure with what you pay for.',
        'The certificate products that came from Venafi are not part of Idira any more. Their renewal is a separate conversation.',
      ],
    },
    { kind: 'heading', text: 'Included is not the same as in use' },
    {
      kind: 'paragraph',
      text: 'We would look at the other side of the table too. Before you ask what else you can buy, ask how much of what you own is switched on.',
    },
    {
      kind: 'table',
      caption: 'A quick test of what you already pay for',
      head: ['Question', 'If the answer is no'],
      rows: [
        [
          'Do we use session recording for all our critical systems?',
          'There is value here you have paid for',
        ],
        ['Have we run discovery in the last three months?', 'You cannot say what is missing'],
        [
          'Do we use the connection service, or only the vault?',
          'Check whether your licence includes it',
        ],
        ['Does threat detection reach our security team?', 'Alerts nobody reads protect nobody'],
        [
          'Do we have users with a full licence who never sign in?',
          'You may be paying for the wrong mix',
        ],
      ],
    },
    { kind: 'heading', text: 'What to ask your account team' },
    {
      kind: 'list',
      items: [
        'Which package is on our order today, by its exact name?',
        'Which Idira capabilities does that include, with nothing more to sign?',
        'Which would be charged from the next renewal, even if they are free now?',
        'Which items in the demonstration can we use today, and which are planned?',
        'If we are self-hosted, what of this applies to us?',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Ask for the answers by email. A licence question answered in a meeting is remembered in two different ways.',
    },
    { kind: 'heading', text: 'A fair way to decide on the extras' },
    {
      kind: 'paragraph',
      text: 'Do not start from the feature. Start from the access that worries you. If your administrators already use vaulted accounts, with recording and daily password changes, then zero standing privilege is a real improvement for a small group of accounts. It is not urgent for all of them. If AI agents already hold keys to your systems, that gap may be the more serious one.',
    },
    {
      kind: 'paragraph',
      text: 'Pick one problem, test the feature on it, and buy what the test proves you need.',
    },
  ],
  sources: [
    {
      title: 'Idira launch announcement: what existing customers receive',
      url: 'https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-introduces-idira--the-next-generation-identity-security-platform-built-for-the-ai-enterprise',
    },
    {
      title: 'How Secure Infrastructure Access works, and what it connects to',
      url: 'https://docs.cyberark.com/setup/latest/en/content/privileged-access/getstarted/learn-about-sia.htm',
    },
    {
      title: 'CyberArk is now Idira: frequently asked questions',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/cyberark-is-now-idira-frequently-asked-questions/ba-p/1430244',
    },
    {
      title: 'Enhanced endpoint management support, for the licence count',
      url: 'https://docs.cyberark.com/epm/latest/en/content/admin/endpoints-mgmnt-support.htm',
    },
  ],
};
