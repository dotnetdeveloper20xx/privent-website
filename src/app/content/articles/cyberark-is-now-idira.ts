import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'CyberArk spent more than twenty years making its name mean one thing: control over the most powerful accounts in a company. Now the name is going. The products carry a new one, Idira, and they belong to Palo Alto Networks.',
    },
    {
      kind: 'paragraph',
      text: 'Three questions follow for anybody who runs the platform. Why did the name go? What does it change for me? And what is each product called now? Here are the answers, and we say where one is only our reading.',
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
    { kind: 'heading', text: 'The names that really changed' },
    {
      kind: 'table',
      caption: 'More than a new first word',
      head: ['Old name', 'New name', 'Note'],
      rows: [
        [
          'CyberArk Privilege Cloud',
          'Idira PAM SaaS',
          'Many documentation pages still say Privilege Cloud',
        ],
        [
          'CyberArk Certificate Manager and PKI (once Venafi)',
          'Next-Generation Trust Security',
          'Not part of Idira. It belongs to network security',
        ],
        [
          'CyberArk Blueprint',
          'Idira Identity Security Blueprint',
          'The vendor also writes Idira Blueprint',
        ],
        [
          'CyberArk Support',
          'Idira Technical Support',
          'Reached through the Palo Alto Networks portal',
        ],
        ['CyberArk Community', 'LIVEcommunity', 'Shared with other Palo Alto Networks products'],
        ['CyberArk University', 'The Learning Center', 'Shared as well'],
        [
          'Tech Partner Portal',
          'Palo Alto Networks Technology Partner Portal',
          'For companies that build integrations',
        ],
      ],
    },
    { kind: 'heading', text: 'The names that only changed their first word' },
    {
      kind: 'paragraph',
      text: 'For these the rule is simple: the product keeps its name, and Idira takes the place of CyberArk.',
    },
    {
      kind: 'table',
      caption: 'Same product, new brand',
      head: ['Old name', 'New name'],
      rows: [
        ['CyberArk Identity Security Platform', 'Idira Identity Security Platform'],
        [
          'CyberArk Privileged Access Manager Self-Hosted',
          'Idira Privileged Access Manager Self-Hosted',
        ],
        ['CyberArk Endpoint Privilege Manager', 'Idira Endpoint Privilege Manager'],
        ['CyberArk Secure Infrastructure Access', 'Idira Secure Infrastructure Access'],
        ['CyberArk Secure Cloud Access', 'Idira Secure Cloud Access'],
        ['CyberArk Secure Web Sessions', 'Idira Secure Web Sessions'],
        ['CyberArk Secrets Manager', 'Idira Secrets Manager'],
        ['CyberArk Secrets Hub', 'Idira Secrets Hub'],
        ['CyberArk Credential Providers', 'Idira Credential Providers'],
        [
          'CyberArk Identity Governance and Administration',
          'Idira Identity Governance and Administration',
        ],
        ['CyberArk Threat Detection and Response', 'Idira Threat Detection and Response'],
        ['CyberArk Marketplace', 'Idira Marketplace, inside the platform'],
        ['CyberArk Docs', 'Idira Docs, still at docs.cyberark.com'],
      ],
    },
    { kind: 'heading', text: 'The older names people still use' },
    {
      kind: 'paragraph',
      text: 'CyberArk had renamed several products before Idira arrived. If your documents are a few years old, you may be two names behind.',
    },
    {
      kind: 'table',
      caption: 'Names from before, and what they mean today',
      head: ['You may read', 'It means'],
      rows: [
        ['EPV, Core PAS, or simply “the Vault”', 'PAM Self-Hosted'],
        ['AIM, or Application Identity Manager', 'Credential Provider'],
        [
          'AAM, or Application Access Manager',
          'Central Credential Provider, the version that applications call over the web',
        ],
        ['Conjur Enterprise, or DAP', 'Secrets Manager, Self-Hosted'],
        ['Conjur Cloud', 'Secrets Manager, SaaS'],
        ['DPA', 'Secure Infrastructure Access. The old short name survives in some role names'],
        ['PSMP', 'PSM for SSH'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Be careful with DAP and DPA. They look like the same letters in a different order, and they are different products.',
    },
    { kind: 'heading', text: 'Parts with no new name that we could find' },
    {
      kind: 'paragraph',
      text: 'We looked for new names for the components of the platform and found none on an official page: PVWA, CPM, PSM, PSM for SSH, and Privileged Threat Analytics. The documentation still uses these names. So can you.',
    },
    {
      kind: 'paragraph',
      text: 'Two of them are being replaced in the cloud version, which is a different thing from a new name. The Secrets Rotation Service takes over from the CPM. Secure Infrastructure Access takes over from PSM for SSH.',
    },
    { kind: 'heading', text: 'Places where the old name will stay for a while' },
    {
      kind: 'list',
      items: [
        'Addresses that end in cyberark.com or cyberark.cloud',
        'Names of interfaces, file paths, services and folders on your servers',
        'Resources that the platform created in your AWS, Azure or Google Cloud account before the change',
        'Integration guides in the marketplace',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Do not rename any of these yourself to look tidy. Something is probably searching for the old word.',
    },
    { kind: 'heading', text: 'What to change in your own documents' },
    {
      kind: 'list',
      items: [
        'Add the new name in brackets the first time you use the old one. Do not replace everything at once.',
        'In the audit register, keep the old name and add the new one beside it, with the date. The auditor needs to see that it is the same system.',
        'In your supplier register, change the owner and the support contact, not only the name.',
        'In your monitoring, look for rules that match the word CyberArk in an email subject or a sender’s name. Those texts have changed, and the rule may be failing in silence.',
        'In job adverts, use both names. Good candidates will search for the one they know.',
      ],
    },
    { kind: 'heading', text: 'Why Palo Alto Networks wanted CyberArk' },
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
    { kind: 'heading', text: 'What the new owner can do for Idira' },
    {
      kind: 'paragraph',
      text: 'Privileged access has always had a blind side. The vault knows that somebody used an administrator account at two in the morning. It does not know that the laptop behind it was showing signs of an attack an hour before. The new owner sees that laptop, and the network, and the cloud.',
    },
    {
      kind: 'table',
      caption: 'Four real benefits, and what each needs from you',
      head: ['Benefit', 'What it takes to feel it'],
      rows: [
        [
          'Signals from other parts of security. Endpoint alerts can lead to fewer rights, and vault events can reach the security team',
          'You need the matching products, or an integration with the ones you have',
        ],
        [
          'Threat research from Unit 42, which works on real incidents',
          'Somebody on your side who reads it and acts',
        ],
        [
          'One public process for security flaws, with scores and fixed versions',
          'A subscription, and a patch process that can keep up',
        ],
        [
          'Size. More engineers, more regions, more money for the product',
          'Patience. Size helps over years, not weeks',
        ],
      ],
    },
    {
      kind: 'paragraph',
      text: 'The first is the strongest argument. The company has published one example: its Cortex tools and the endpoint product from Idira can take rights away from an account under suspicion, and leave the computer running. For an incident team, that is a better choice than cutting off a whole machine in the middle of the day.',
    },
    { kind: 'heading', text: 'The open questions' },
    {
      kind: 'paragraph',
      text: 'Some of these doubts come from an article in CSO magazine, and some are ours.',
    },
    {
      kind: 'paragraph',
      text: 'Will prices and packages change? When a company sells platforms, bundles follow. A bundle is good value if you need the parts. It is expensive if you need one.',
    },
    {
      kind: 'paragraph',
      text: 'Will we be tied in? If your identity, network and security operations all come from one supplier, leaving any of them gets harder. Some organisations also have a rule against depending on a single supplier, and regulators in finance ask about it.',
    },
    {
      kind: 'paragraph',
      text: 'Will it still work well with everybody else? CyberArk’s strength was that it connected to nearly everything, including products that compete with its new owner. That matters if your firewall or your security monitoring comes from another company. We found no official page that says this will change. It is still worth asking about.',
    },
    {
      kind: 'paragraph',
      text: 'Will the experts stay? Any purchase of this size moves people around. You will notice it first in support.',
    },
    {
      kind: 'paragraph',
      text: 'What about self-hosted? The company tells its story in the cloud. The self-hosted product has a published support policy that runs for years, and that is a stronger promise than a slide. Read the policy, and plan by it.',
    },
    { kind: 'heading', text: 'Three things to do' },
    {
      kind: 'list',
      items: [
        'Ask how the roadmap of the product you run has changed since the purchase. Ask for it in writing.',
        'Test one integration with a product from another company that you rely on, after each upgrade.',
        'Write one page on what you would do if you had to replace this supplier. You will probably never use it. It makes every renewal easier.',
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
    { kind: 'heading', text: 'One warning about the vendor’s own list' },
    {
      kind: 'paragraph',
      text: 'When we read the vendor’s page about the new names, the old name had been replaced in the “previous name” column as well. Several rows showed the same name twice. So we compared it with other official pages, and marked above what we could not find. If you meet a name that is missing here, tell us and we will look for it.',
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
    {
      title: 'Partner integration guide: current and previous names',
      url: 'https://github.com/cyberark/Idira-Partner-Integration-Docs/blob/main/docs/secrets-management/decision-guide.md',
    },
    {
      title: 'Certificate Manager is now Next-Generation Trust Security',
      url: 'https://www.paloaltonetworks.com.au/network-security/next-gen-trust-security/certificate-manager',
    },
    {
      title: 'Annual report 2026 (Form 10-K), Palo Alto Networks',
      url: 'https://investors.paloaltonetworks.com/static-files/f2f15200-725b-44cc-9988-4fdacf624c98',
    },
    {
      title: 'Cortex and Idira Endpoint Privilege Manager',
      url: 'https://www.paloaltonetworks.com/resources/techbriefs/cortex-and-idira-endpoint-privilege-manager',
    },
    {
      title: 'End of life policy for self-hosted products',
      url: 'https://docs.cyberark.com/end-of-life-policy/latest/en/content/eol-self-hosted-products.htm',
    },
  ],
};
