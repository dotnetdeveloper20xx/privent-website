import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'If you have spent your career with CyberArk, you may know Palo Alto Networks as the firewall company your network team talks about. It now owns the platform you run. It is worth knowing who they are, what they are good at, and what is still an open question.',
    },
    {
      kind: 'paragraph',
      text: 'This is not a sales page. We looked for the real benefits and for the doubts, and give both.',
    },
    { kind: 'heading', text: 'The company in one minute' },
    {
      kind: 'paragraph',
      text: 'Palo Alto Networks was founded in 2005 and made its name with a new kind of firewall. It is one of the largest companies that sell only security. Its latest annual report counts almost 22,000 employees, and says about 4,200 of them came with CyberArk.',
    },
    {
      kind: 'paragraph',
      text: 'It describes itself through a few platforms, and identity is now one of them.',
    },
    {
      kind: 'table',
      caption: 'The platforms, as the company describes them',
      head: ['Platform', 'What it is about'],
      rows: [
        [
          'Network and AI security',
          'Firewalls, secure remote access, and protection for AI systems',
        ],
        ['Cortex', 'The security operations team, and cloud security'],
        ['Idira', 'Identity: people, machines and AI agents'],
        ['Unit 42', 'Threat research, and help during an incident'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Its strategy has a name of its own, platformization. In plain words: buy more from one supplier, and let the parts work together.',
    },
    { kind: 'heading', text: 'What else they make, and where it meets you' },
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
    { kind: 'heading', text: 'Why this can be good for Idira' },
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
    {
      kind: 'paragraph',
      text: 'One analyst made a similar point to CSO magazine: customers can now link privileged access to controls in the network, the cloud and security operations, which used to need several suppliers.',
    },
    { kind: 'heading', text: 'The open questions' },
    { kind: 'paragraph', text: 'The same article collected some doubts. We add a few of our own.' },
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
    { kind: 'heading', text: 'What has already happened' },
    {
      kind: 'paragraph',
      text: 'It is fair to look at the record as well as the promises. So far, under the new owner:',
    },
    {
      kind: 'list',
      items: [
        'The products carried on. Self-hosted got version 15.2, with support until 2029.',
        'Support, training, exams and downloads all moved, most of them in one month. The dates were announced ahead, and it was still a lot of change at once.',
        'Several parts of the cloud service are being replaced by newer ones, each with an end date. That is normal for a cloud service, and it is work for you.',
        'Security flaws are now published in the same place, and in the same form, as those of the firewalls.',
      ],
    },
    { kind: 'heading', text: 'So is it good for you?' },
    {
      kind: 'paragraph',
      text: 'If you already use Palo Alto Networks products, probably yes. Ask both account teams to come to the same meeting, and ask them to show the integration working and not only on a slide.',
    },
    {
      kind: 'paragraph',
      text: 'If you do not, very little changes day to day. You still have a strong privileged access platform. You also have a supplier that will invite you to buy more. You can say no, and the vault will keep changing passwords.',
    },
    {
      kind: 'paragraph',
      text: 'If you are in a regulated industry, update your supplier register. The owner, the support contact and perhaps the contract party have changed. Somebody will ask how you assessed it.',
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
  ],
  sources: [
    {
      title: 'Annual report 2026 (Form 10-K), Palo Alto Networks',
      url: 'https://investors.paloaltonetworks.com/static-files/f2f15200-725b-44cc-9988-4fdacf624c98',
    },
    {
      title: 'Palo Alto Networks completes the acquisition of CyberArk',
      url: 'https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-cyberark-to-secure-the-ai-era',
    },
    {
      title: 'Palo Alto closes privileged access gap with CyberArk acquisition, CSO',
      url: 'https://www.csoonline.com/article/4131325/palo-alto-closes-privileged-access-gap-with-25b-cyberark-acquisition.html',
    },
    {
      title: 'Products A to Z, Palo Alto Networks',
      url: 'https://www.paloaltonetworks.com/products/products-a-z',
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
