import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'CyberArk spent more than twenty years making its name mean one thing: control over the most powerful accounts in a company. Now the name is going. The products carry a new one, Idira, and they belong to Palo Alto Networks.',
    },
    {
      kind: 'paragraph',
      text: 'Two questions follow for anybody who runs the platform. Why would anybody drop a name like that? And does it change anything I have to do? Here is our reading of both.',
    },
    { kind: 'heading', text: 'What happened, in order' },
    {
      kind: 'table',
      caption: 'From CyberArk to Idira',
      head: ['When', 'What happened'],
      rows: [
        [
          'July 2025',
          'Palo Alto Networks announced that it would buy CyberArk, for about 25 billion dollars',
        ],
        ['February 2026', 'The purchase was completed'],
        ['May 2026', 'Idira was launched, and the new name began to appear in the products'],
        ['August 2026', 'The CyberArk website moved into the Palo Alto Networks website'],
        ['November 2026', 'Support, the community, training and exams moved too'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Look at the last two rows. The name changed quickly, but it was the least important part. The places you go for help changed as well, and that is the part your team will feel.',
    },
    { kind: 'heading', text: 'Why a network security company wanted CyberArk' },
    {
      kind: 'paragraph',
      text: 'Palo Alto Networks grew up with firewalls. A firewall asks whether this traffic should pass. For years that was the main question. Today an attacker often does not break in at all. They sign in, with an account that was allowed to be there.',
    },
    {
      kind: 'paragraph',
      text: 'The company says so in its own words: identity has become the main way in, and machine accounts now far outnumber people. It had products for the network, the cloud and the security operations team. It had nothing of its own for privileged access. CyberArk filled the gap in one step.',
    },
    {
      kind: 'paragraph',
      text: 'There is a business reason too. Palo Alto Networks wants customers to buy a platform and not a shelf of separate tools. Identity was the missing piece. The company now calls it a core pillar.',
    },
    { kind: 'heading', text: 'Why not keep the name?' },
    { kind: 'paragraph', text: 'This part is our reading, not a quotation.' },
    {
      kind: 'paragraph',
      text: 'The word CyberArk says privileged access. That was its strength, and for the new owner it is also a limit. Idira is meant to cover everybody: employees, developers, machines and AI agents. A buyer who hears CyberArk thinks of a vault for administrators. A new name lets the company start a wider conversation.',
    },
    {
      kind: 'paragraph',
      text: 'It also ends a practical problem. Two brands need two websites, two support desks and two exam programmes. One brand under one roof needs one of each.',
    },
    { kind: 'heading', text: 'The idea behind the platform' },
    {
      kind: 'paragraph',
      text: 'Strip away the launch language and the idea is this. For a long time, a small group of administrators got strong controls and everybody else got a password. But a developer with cloud rights, a finance user with payment rights and a script with a database key can all do serious harm. So treat every identity as if it could be privileged, and give it power only while it needs it.',
    },
    {
      kind: 'paragraph',
      text: 'Most experienced CyberArk engineers will agree with that. They may also point out that it is easier to say than to do, in an estate with old servers and applications nobody dares to touch. Both are true.',
    },
    { kind: 'heading', text: 'What has not changed' },
    {
      kind: 'list',
      items: [
        'The parts you know are still there: Vault, PVWA, CPM and PSM do the same jobs. The skills of your team keep their value.',
        'Self-hosted is still a supported product. Version 15.2 has fixes and support until July 2029.',
        'You do not need other Palo Alto Networks products to run it. The company said it would stay available as a platform of its own.',
        'Addresses and interfaces that contain the CyberArk name still work. The vendor says later phases may change them, with notice.',
        'You do not have to upgrade to get the new logo. For self-hosted it came with 15.2, and it can wait for your normal upgrade.',
      ],
    },
    { kind: 'heading', text: 'What has changed, beyond the logo' },
    {
      kind: 'list',
      items: [
        'Support cases go through a different portal, with new sign-ins.',
        'Security notices come out on the Palo Alto Networks page, and you have to subscribe to get them by email.',
        'Licence files and software sit inside the Idira platform, even for self-hosted customers.',
        'New features arrive in the cloud service first. That was already true, and it is now much easier to see.',
        'The certificate and PKI products that came from Venafi went elsewhere. They are part of network security now, and not part of Idira.',
      ],
    },
    { kind: 'heading', text: 'How to explain it inside your company' },
    {
      kind: 'paragraph',
      text: 'To your users: the name on the screen is new, the service is the same, and we will tell you before anything else changes. Say this before they see it, because a sudden new logo on a sign-in page looks like phishing.',
    },
    {
      kind: 'paragraph',
      text: 'To your managers: our supplier has a new owner. The product is supported, the contract carries on, and we are checking what the change means at the next renewal.',
    },
    {
      kind: 'paragraph',
      text: 'To your auditor: here is a page that links the old names to the new ones, so your evidence from last year still matches the evidence from this year.',
    },
    { kind: 'heading', text: 'What we would watch' },
    {
      kind: 'list',
      items: [
        'Whether self-hosted keeps getting new features, or mainly fixes.',
        'Which capabilities need a further licence, and whether that line moves.',
        'How soon addresses and interfaces start to change, and how much notice you get.',
        'Whether support keeps its depth. Ask how long your last three cases took, and compare in a year.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'None of these is a reason to leave. They are the things to raise in a review, with somebody who can answer.',
    },
  ],
  sources: [
    {
      title: 'Palo Alto Networks completes the acquisition of CyberArk',
      url: 'https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-cyberark-to-secure-the-ai-era',
    },
    {
      title: 'Idira launch announcement, Palo Alto Networks',
      url: 'https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-introduces-idira--the-next-generation-identity-security-platform-built-for-the-ai-enterprise',
    },
    {
      title: 'CyberArk-to-Idira transition: brand and product experience',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/cyberark-to-idira-transition-brand-product-experience/ba-p/1430444',
    },
    {
      title: 'CyberArk is now Idira: frequently asked questions',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/cyberark-is-now-idira-frequently-asked-questions/ba-p/1430244',
    },
    {
      title: 'Palo Alto closes privileged access gap with CyberArk acquisition, CSO',
      url: 'https://www.csoonline.com/article/4131325/palo-alto-closes-privileged-access-gap-with-25b-cyberark-acquisition.html',
    },
  ],
};
