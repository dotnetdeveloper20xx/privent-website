import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'The old CyberArk community did everything. You opened cases there, searched for answers, downloaded software, read bulletins and argued about plugins. It closed in November 2026, and its jobs went to several different places.',
    },
    {
      kind: 'paragraph',
      text: 'Keep this page open for the next few months. It says where each thing is, and what stops people at the door.',
    },
    { kind: 'heading', text: 'Where to go for what' },
    {
      kind: 'table',
      caption: 'The old CyberArk jobs and their new addresses',
      head: ['You want to', 'Go to', 'What to know'],
      rows: [
        [
          'Open or follow a support case',
          'Customer Support Portal, then Create a Case, then Idira',
          'Your old sign-in does not work',
        ],
        [
          'Search known problems and answers',
          'The same portal, under Resources, Knowledge Base',
          'Filter by the Idira product',
        ],
        ['Read the product documentation', 'docs.cyberark.com', 'The address has not changed'],
        [
          'Check whether a cloud service is down',
          'status.cyberark.com',
          'The address has not changed',
        ],
        [
          'Read security advisories',
          'security.paloaltonetworks.com',
          'Emails go only to subscribers',
        ],
        [
          'Download software or a licence file',
          'Your Idira tenant: Setup space, Ecosystem Hub',
          'Self-hosted customers have a small tenant for this',
        ],
        [
          'Find an integration or a plugin',
          'The same Ecosystem Hub, or the public marketplace',
          'The public one is only for looking',
        ],
        [
          'Send a file to the vendor',
          'Support portal: Tools, File Exchange Hub',
          'It replaces My Company Files',
        ],
        [
          'Ask for a feature',
          'Support portal: Resources, Enhancement Requests',
          'Old requests were copied across',
        ],
        [
          'Ask other users',
          'LIVEcommunity: Products, Idira',
          'Technical support does not answer here',
        ],
        ['Take a course', 'The Learning Center', 'Paid self-paced courses need a subscription'],
        [
          'Book classroom training',
          'The scheduling portal of the authorised training partners',
          'It is no longer included with success plans',
        ],
        [
          'Book an exam',
          'Pearson, through the Palo Alto Networks programme',
          'Badges come from Credly',
        ],
      ],
    },
    { kind: 'heading', text: 'Support: do this before you need it' },
    {
      kind: 'paragraph',
      text: 'The first person to discover a missing sign-in should not be the one on call.',
    },
    {
      kind: 'list',
      items: [
        'Look for the activation email, from noreply@paloaltonetworks.com. Your user name is the email address you used before.',
        'If your company already buys from Palo Alto Networks, Idira may sit under a separate account. Use the account selector at the top.',
        'Find your Super User. That person decides who else can open cases. The role with limited rights cannot open one.',
        'If a partner opens cases for you, give that partner permission in the portal. Without it, they cannot help you there.',
        'Open a small case as a test. New access can take a day or two to work.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Moving from self-hosted to the cloud version starts here as well. It is an administrative case and not a technical one, and that is not easy to guess.',
    },
    { kind: 'heading', text: 'Security advisories: the one you must sign up for' },
    {
      kind: 'paragraph',
      text: 'The old bulletins by email have stopped. The new emails go only to people who ask. Open your preferences in the support portal and switch on security advisories.',
    },
    {
      kind: 'paragraph',
      text: 'They come out on the second Wednesday of each month, with no regular issue in December. Urgent ones can appear on any day. So use a shared mailbox, and have one person look at the page as well. The email covers every Palo Alto Networks product, so look for the section on Idira.',
    },
    {
      kind: 'paragraph',
      text: 'Old bulletins are kept in LIVEcommunity as an archive. Nothing new is added there.',
    },
    { kind: 'heading', text: 'Licence files: the surprise for self-hosted customers' },
    {
      kind: 'paragraph',
      text: 'You now sign in to a cloud platform to fetch a licence for a product that runs in your own data centre. The vendor created a small tenant for customers who had none. One administrator received an email to activate it, and that person can let others in with the Ecosystem Admins role.',
    },
    {
      kind: 'paragraph',
      text: 'Check it well before your licence ends. If the email went to somebody who has left, you will need a support case first.',
    },
    {
      kind: 'paragraph',
      text: 'Downloads come with a SHA-256 checksum. Compare it before you install. It takes a minute, and this is the software that guards your passwords.',
    },
    { kind: 'heading', text: 'Documentation: how to find the right page' },
    {
      kind: 'list',
      items: [
        'The address holds the product and the version. A page marked “latest” may describe a newer version than yours. Look for your own version in the list.',
        'Read the release notes as well as the page about the feature. The two are sometimes updated at different times.',
        'The documents will move to the Palo Alto Networks documentation site over time. The vendor promises notice. Save the title of a page along with its address, so that you can find it again.',
        'For anything you act on, keep a copy of the page with the day you read it.',
      ],
    },
    { kind: 'heading', text: 'Training and exams' },
    {
      kind: 'paragraph',
      text: 'Completed courses were copied across. Half-finished ones were copied too, but went back to zero. Existing training credits and exam vouchers stay valid until their own end dates.',
    },
    {
      kind: 'table',
      caption: 'What happened to the CyberArk certificates people already had',
      head: ['If the certificate', 'Then'],
      rows: [
        ['Has a direct equivalent in the new programme', 'The holder receives the new one'],
        ['Has no direct equivalent', 'It stays valid until its own expiry date'],
        [
          'Was earned or renewed more than two years before 24 November 2026',
          'It expired on that date',
        ],
      ],
    },
    {
      kind: 'paragraph',
      text: 'The page we read does not say which old certificate matches which new one. If you hire people or suppliers for their certificates, us included, ask to see the current status and not only a logo.',
    },
    { kind: 'heading', text: 'Community: what is worth reading' },
    {
      kind: 'paragraph',
      text: 'LIVEcommunity mixes good engineering answers with unanswered questions. The migration checklists and best practice articles from the vendor’s own staff are the strongest part. Treat an accepted answer as a hint, not as a rule. It was right for the person who asked, on the day they asked.',
    },
    { kind: 'heading', text: 'A ten-minute check for your team' },
    {
      kind: 'list',
      items: [
        'Two people can open a support case.',
        'One shared mailbox receives security advisories.',
        'Somebody has fetched the licence file from the new place.',
        'The runbook has the new addresses.',
        'Mail filters let messages from paloaltonetworks.com through.',
      ],
    },
  ],
  sources: [
    {
      title: 'CyberArk is now Idira: frequently asked questions',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/cyberark-is-now-idira-frequently-asked-questions/ba-p/1430244',
    },
    {
      title: 'Training and certification transition guide (PDF)',
      url: 'https://www.paloaltonetworks.com/content/dam/pan/en_US/assets/pdf/guides/idira/idira-training-certification-transition-guide.pdf',
    },
    {
      title: 'Using the Customer Support Portal for Idira',
      url: 'https://knowledgebase.paloaltonetworks.com/KCSArticleDetail?id=kA1hj0000001nBZCAY',
    },
    {
      title: 'Partner authorisation for support cases',
      url: 'https://live.paloaltonetworks.com/t5/pam-self-hosted-articles/idira-partner-support-authorization-moving-to-the-palo-alto/ta-p/1427220',
    },
    {
      title: 'Palo Alto Networks security advisories',
      url: 'https://security.paloaltonetworks.com/',
    },
  ],
};
