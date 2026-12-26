import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Your runbook says one name, the screen says another and the invoice says a third. This page puts them side by side.',
    },
    {
      kind: 'paragraph',
      text: 'Most of it follows one rule: the product keeps its name, and Idira takes the place of CyberArk. The exceptions are the ones that cause confusion, so they come first.',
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
    { kind: 'heading', text: 'One warning about the vendor’s own list' },
    {
      kind: 'paragraph',
      text: 'When we read the vendor’s page about the new names, the old name had been replaced in the “previous name” column as well. Several rows showed the same name twice. So we compared it with other official pages, and marked above what we could not find. If you meet a name that is missing here, tell us and we will look for it.',
    },
  ],
  sources: [
    {
      title: 'CyberArk-to-Idira transition: brand and product experience',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/cyberark-to-idira-transition-brand-product-experience/ba-p/1430444',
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
      title: 'CyberArk is now Idira: frequently asked questions',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/cyberark-is-now-idira-frequently-asked-questions/ba-p/1430244',
    },
  ],
};
