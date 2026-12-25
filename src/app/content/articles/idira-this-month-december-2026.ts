import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'The vendor’s news page had more than 500 entries when we read it on 25 December 2026. Most of them need nothing from you. This is the short version: what needs a person, who it affects, and by when.',
    },
    { kind: 'heading', text: 'Do these now' },
    {
      kind: 'list',
      items: [
        'Self-hosted, any version: read the security advisories of 9 December and plan the patch. Version 15.0 has no fix of its own, so it has to move to 15.2.',
        'Self-hosted with PVWA: install both of Microsoft’s December fixes for ASP.NET and IIS, then restart the server. Attacks are confirmed.',
        'Self-hosted, installed with the deployment automation: change the administrator passwords and deal with the old logs. The upgrade does not do it for you.',
      ],
    },
    { kind: 'heading', text: 'Dates to put in the calendar' },
    {
      kind: 'table',
      caption: 'Coming up, in date order',
      head: ['Date', 'What happens', 'Who it affects'],
      rows: [
        [
          'About 28 December',
          'Database gateways start to require firewall rules by full domain name',
          'Secure Infrastructure Access, for databases',
        ],
        ['31 December', 'Fixes stop for 15.0, and support ends for 14.4', 'Self-hosted'],
        ['12 January', 'Support ends for connectors on Windows Server 2016', 'Privilege Cloud'],
        [
          '15 January',
          'PO Boxes older than version 1.1.1 stop syncing',
          'Identity governance (IGA)',
        ],
        ['31 January', 'Standard support and fixes end for 14.0', 'Self-hosted'],
        [
          '1 February',
          'Connections must use HTTPS and a host name, not an IP address',
          'Identity governance (IGA)',
        ],
        [
          '1 February to 1 March',
          'Old pages, old interfaces and old agents stop, by region',
          'Endpoint Privilege Manager',
        ],
        ['1 May', 'The old console closes for everybody', 'Endpoint Privilege Manager'],
      ],
    },
    { kind: 'heading', text: 'Three that are easy to miss' },
    {
      kind: 'paragraph',
      text: 'The PO Box. It links the governance service to your internal systems. If it was installed once and forgotten, nobody will think of it until the syncs fail in mid-January.',
    },
    {
      kind: 'paragraph',
      text: 'HTTPS for governance. The rule covers more than the main connection. It includes token addresses, webhooks, ticketing and email. A connection that uses an internal IP address needs a name as well.',
    },
    {
      kind: 'paragraph',
      text: 'Database gateways. The vendor gave about two weeks’ notice on 14 December. The change is on the machines your administrators connect from, so the firewall team needs to know, not only the PAM team.',
    },
    { kind: 'heading', text: 'You can leave these for later' },
    {
      kind: 'paragraph',
      text: 'The month also brought a new overview page for access, an AI assistant that helps people find the right target, and more ways to import AI agents. They are worth a look when things are quiet. None of them has a deadline.',
    },
    { kind: 'heading', text: 'A habit worth having' },
    {
      kind: 'paragraph',
      text: 'Give one person fifteen minutes on the first Monday of each month. They read the notices marked “heads-up”, ignore the rest, and write down only what has a date. That is all this page is.',
    },
  ],
  sources: [
    { title: 'What’s new in Idira', url: 'https://docs.cyberark.com/whats-new/latest/en/' },
    {
      title: 'End of life policy for self-hosted products',
      url: 'https://docs.cyberark.com/end-of-life-policy/latest/en/content/eol-self-hosted-products.htm',
    },
    {
      title: 'Privilege Cloud release notes, version 15.1',
      url: 'https://docs.cyberark.com/privilege-cloud-standard/latest/en/content/privilege%20cloud/privcloud-rns.htm',
    },
    {
      title: 'CVE-2026-0340, code execution in the Digital Vault',
      url: 'https://security.paloaltonetworks.com/CVE-2026-0340',
    },
    {
      title: 'Microsoft: guidance on the ASP.NET and IIS vulnerabilities',
      url: 'https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/',
    },
  ],
  checked: '25 December 2026',
};
