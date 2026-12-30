import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'A renewal is the one moment in the year when everybody at the table wants to answer your questions. Many teams waste it on the discount.',
    },
    {
      kind: 'paragraph',
      text: 'These ten questions are for the engineer who will live with the result. Bring them to the meeting, and ask for the answers in writing. We are engineers and not lawyers, so have the contract itself read by somebody who is.',
    },
    { kind: 'heading', text: 'Before the meeting: three numbers' },
    {
      kind: 'table',
      caption: 'Know these before anybody else does',
      head: ['Number', 'Where to find it'],
      rows: [
        ['People who used the platform in the last 90 days', 'The activity and user reports'],
        [
          'Accounts under management, and how many really change their password',
          'The inventory and compliance reports',
        ],
        [
          'Systems that should be covered and are not',
          'Your server and cloud inventory, compared with the vault',
        ],
      ],
    },
    {
      kind: 'paragraph',
      text: 'The first tells you whether you pay for too many. The third tells you whether you need more. Without them, you will be negotiating with the supplier’s numbers.',
    },
    { kind: 'heading', text: 'Then find out which licence you have' },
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
        'The certificate products that came from Venafi are not part of IDIRA any more. Their renewal is a separate conversation.',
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
    { kind: 'heading', text: 'About what you are buying' },
    {
      kind: 'paragraph',
      text: '1. What exactly is on the order? Product names changed with IDIRA, and so did some packages. Ask for a table with the old name, the new name and the quantity. A line that nobody can explain should not be renewed.',
    },
    {
      kind: 'paragraph',
      text: '2. What do we own and not use? The table above is the start. Ask which features your licence covers today, with nothing more to sign.',
    },
    {
      kind: 'paragraph',
      text: '3. Which features in the presentation can we use on the day we sign? Vendors mark future items with words like planned or coming soon. Put only what exists today into your decision.',
    },
    {
      kind: 'paragraph',
      text: '4. How is each licence counted? By named user, by account, by active agent? Ask what happens when you go over, and at what price. Ask too whether you can lower the number next year.',
    },
    { kind: 'heading', text: 'About the version you run' },
    {
      kind: 'paragraph',
      text: '5. When do security fixes stop for our version? Not when support ends. When fixes stop. If that date falls inside the new contract, the upgrade belongs in the same conversation.',
    },
    {
      kind: 'paragraph',
      text: '6. Which parts of what we use will be replaced during this contract? In the cloud version, several components have an end date already. Ask for the list, with dates, and ask who pays for the work.',
    },
    {
      kind: 'paragraph',
      text: '7. What is the plan for self-hosted? If you run it yourself, ask what is coming in the next two years. New features, or fixes only? Both can be fine. You should know which.',
    },
    { kind: 'heading', text: 'About the day something breaks' },
    {
      kind: 'paragraph',
      text: '8. Which support level are we paying for, and what does it promise? Check the hours, the answer time for the most serious cases, and whether that time means an answer or a solution. Then compare it with your last three cases.',
    },
    {
      kind: 'paragraph',
      text: '9. How do we get our data out? Ask how you would export accounts, settings, recordings and audit records, in which format, and for how long after the contract ends. Try a small export while you are still a customer. For banks and insurers in the EU, DORA asks for an exit plan for important services, so somebody will want to see this.',
    },
    {
      kind: 'paragraph',
      text: '10. What happens if we do not sign by the date? Ask what stops on the day after: updates, support, downloads, or the cloud service itself. If you own perpetual licences, ask what you give up by changing to a subscription. A third-party summary of the contract terms says the change ends the perpetual licence, so read that clause before you agree.',
    },
    { kind: 'heading', text: 'What a good answer sounds like' },
    {
      kind: 'table',
      caption: 'How to tell an answer from a promise',
      head: ['You hear', 'Ask next'],
      rows: [
        [
          '“It is on the roadmap”',
          'Is it in the contract? If not, we will treat it as not included',
        ],
        [
          '“Everybody is moving to the cloud”',
          'What would our own move cost, and what does not come with us?',
        ],
        ['“This price ends on Friday”', 'What changes on Saturday?'],
        ['“It is included in the platform”', 'Which line of the order says so?'],
        ['“You are fully covered by support”', 'For which version, and until when?'],
      ],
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
    { kind: 'heading', text: 'A calm timetable' },
    {
      kind: 'list',
      items: [
        'Nine months before: collect the three numbers and check the version dates.',
        'Six months before: decide whether to stay, upgrade or move. The renewal should follow that decision, and not lead it.',
        'Four months before: ask the ten questions.',
        'Two months before: legal and purchasing read the final terms.',
        'One month before: check that you can still download your licence file, and that you know who will install it.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'If you have only a few weeks, ask questions 1, 5 and 10. Then try for a short extension rather than a long contract you have not read.',
    },
    { kind: 'heading', text: 'And one question for yourselves' },
    {
      kind: 'paragraph',
      text: 'If this platform disappeared tomorrow, which three things would you miss first? Those are what you are really paying for. Make sure that they work, and that they are in the contract.',
    },
  ],
  sources: [
    {
      title: 'End of life policy for self-hosted products',
      url: 'https://docs.cyberark.com/end-of-life-policy/latest/en/content/eol-self-hosted-products.htm',
    },
    {
      title: 'IDIRA launch announcement: what existing customers receive',
      url: 'https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-introduces-idira--the-next-generation-identity-security-platform-built-for-the-ai-enterprise',
    },
    {
      title: 'CyberArk contract, support and lifecycle terms, Licenseware (third party)',
      url: 'https://wiki.licenseware.io/wiki/cyberark-contract-support-and-lifecycle-terms/',
    },
    {
      title: 'How Secure Infrastructure Access works, and what it connects to',
      url: 'https://docs.cyberark.com/setup/latest/en/content/privileged-access/getstarted/learn-about-sia.htm',
    },
    {
      title: 'CyberArk is now IDIRA: frequently asked questions',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/cyberark-is-now-idira-frequently-asked-questions/ba-p/1430244',
    },
    {
      title: 'Enhanced endpoint management support, for the licence count',
      url: 'https://docs.cyberark.com/epm/latest/en/content/admin/endpoints-mgmnt-support.htm',
    },
  ],
};
