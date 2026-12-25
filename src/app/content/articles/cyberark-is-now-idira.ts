import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    { kind: 'heading', text: 'Why the name changed' },
    {
      kind: 'paragraph',
      text: 'CyberArk became part of Palo Alto Networks in February 2026. In May the company launched Idira, its identity security platform, and the CyberArk name began to disappear from products, documents and portals.',
    },
    { kind: 'heading', text: 'What it means for you' },
    {
      kind: 'paragraph',
      text: 'If you run the platform, the practical question is simple: does anything break, and is there anything you need to do?',
    },
    { kind: 'heading', text: 'Your platform keeps working' },
    {
      kind: 'paragraph',
      text: 'The first phase was about branding: logos, screens, documentation and automated emails. Palo Alto Networks says most customers need take no immediate action. For self-hosted products the new branding arrives inside normal software releases, and you do not have to install it to keep running.',
    },
    {
      kind: 'paragraph',
      text: 'Product addresses, APIs and integration tools were not part of that first phase. The vendor says later phases may include them, with advance notice.',
    },
    { kind: 'heading', text: 'Support has moved' },
    {
      kind: 'paragraph',
      text: 'On 16 November 2026 the community, marketplace and knowledge base moved to Palo Alto Networks platforms, and support cases are now handled in its Customer Support Portal. A production incident is a bad time to discover that nobody can log in.',
    },
    { kind: 'heading', text: 'Certifications have changed too' },
    {
      kind: 'paragraph',
      text: 'Exams now run through the Palo Alto Networks certification programme. Some older certifications convert to a new equivalent. Any certification earned or renewed more than two years before 24 November 2026 expired on that date. If you rely on certified staff or suppliers, ask for current status.',
    },
    { kind: 'heading', text: 'What to check this month' },
    {
      kind: 'list',
      items: [
        'Confirm that the right people can open a case in the new support portal.',
        'Search your integrations, scripts and firewall rules for hard-coded CyberArk addresses, so you know where they are before anything changes.',
        'Tell users that the new name on screens and emails is genuine. Unexpected branding looks like phishing.',
        'Update runbooks, supplier records and audit documents that name the product.',
        'Check the certification status of your team and your partners.',
      ],
    },
    { kind: 'heading', text: 'The short version' },
    {
      kind: 'paragraph',
      text: 'This is mostly an administrative change, not a technical emergency. An hour of checking now will save a difficult afternoon later. Details were correct in December 2026, so please check the vendor pages below for updates.',
    },
  ],
  sources: [
    {
      title: 'CyberArk is now Idira: frequently asked questions, Palo Alto Networks',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/cyberark-is-now-idira-frequently-asked-questions/ba-p/1430244',
    },
    {
      title: 'CyberArk-to-Idira transition: brand and product experience, Palo Alto Networks',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/cyberark-to-idira-transition-brand-product-experience/ba-p/1430444',
    },
    {
      title: 'Idira launch announcement, Palo Alto Networks',
      url: 'https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-introduces-idira--the-next-generation-identity-security-platform-built-for-the-ai-enterprise',
    },
  ],
};
