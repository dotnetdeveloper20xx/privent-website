import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Privilege Cloud takes the Vault off your hands. It does not take the connector servers. Every few years Windows itself runs out of support, and you have to replace them.',
    },
    {
      kind: 'paragraph',
      text: 'Windows Server 2016 is the current case. This is how to do it without a bad week, and the list of things people forget is the same for every version.',
    },
    { kind: 'heading', text: 'What ends for Windows Server 2016' },
    {
      kind: 'paragraph',
      text: 'The Privilege Cloud release notes for version 15.1 say that support for Windows Server 2016 as a host for PSM and CPM ends on 12 January 2027. Microsoft’s own extended support for Windows Server 2016 ends at the same time, so the server also stops getting its regular security updates.',
    },
    {
      kind: 'paragraph',
      text: 'Nothing switches off on the day. Password changes and sessions should carry on. What you lose is help when they do not, on a server that sits between your administrators and everything they manage.',
    },
    {
      kind: 'paragraph',
      text: 'The vendor lists Windows Server 2019 as the recommended minimum, with 2022 and 2025 as the other choices. If you are doing the work anyway, a newer version buys more time before you do it again.',
    },
    {
      kind: 'paragraph',
      text: 'One warning: when we compared them, the vendor’s page of connector requirements still listed 2016 as supported. Go by the release notes. They carry the date.',
    },
    { kind: 'heading', text: 'Does it apply to self-hosted?' },
    {
      kind: 'paragraph',
      text: 'The notice is in the Privilege Cloud release notes, and we have not found the same one for self-hosted. Microsoft’s date applies to every Windows Server 2016 machine, though, and the vendor’s policy lets it stop supporting a platform once its maker has. Ask support for a written answer if this is you.',
    },
    { kind: 'heading', text: 'Build new, do not upgrade in place' },
    {
      kind: 'paragraph',
      text: 'You could upgrade Windows on the existing server. We would build a new one beside it. The old connector keeps working while you test, and if something is wrong you simply go back. It also shows you what was on the old server that nobody wrote down.',
    },
    { kind: 'heading', text: 'The things people forget' },
    {
      kind: 'list',
      items: [
        'RDS licences. The vendor’s requirements say that from Windows Server 2019, per-user licences no longer work for local users. Either use per-device licences, or move the PSM application users to the domain. Decide this first, because it changes the build.',
        'AppLocker rules. PSM allows only the programs on its list. Rules added over the years for your own connection clients have to be carried over and tested.',
        'The connection clients themselves. Database tools, browsers and management consoles need to be the right version, in the right folder.',
        'Custom plugins and connectors, with the settings files that belong to them.',
        'Firewall rules written for the old server’s address, on both sides.',
        'Certificates, server hardening policies and antivirus exclusions.',
        'Monitoring. A new server nobody watches is how the next problem stays hidden.',
      ],
    },
    { kind: 'heading', text: 'A sensible order' },
    {
      kind: 'list',
      items: [
        'List every connector server, its Windows version, and what runs on it.',
        'Find the servers that are the only one doing their job. Do those with the most care.',
        'Build one new connector and test it with your most awkward application, not the easiest.',
        'Move a small group of accounts and users. Watch it for a week.',
        'Move the rest, then switch the old servers off for a week before you delete them.',
      ],
    },
    { kind: 'heading', text: 'If you miss the date' },
    {
      kind: 'paragraph',
      text: 'Many teams will. Then make it a decision, not an accident. Record the risk with an owner and an end date. Ask Microsoft or your reseller about paid security updates. Limit who and what can reach those servers, and do the ones that face the most users first.',
    },
  ],
  sources: [
    {
      title: 'Privilege Cloud release notes, version 15.1',
      url: 'https://docs.cyberark.com/privilege-cloud-standard/latest/en/content/privilege%20cloud/privcloud-rns.htm',
    },
    {
      title: 'Privilege Cloud Connector requirements',
      url: 'https://docs.cyberark.com/privilege-cloud-standard/latest/en/content/privilege%20cloud/privcloud-sys-req-connector.htm',
    },
    {
      title: 'Microsoft: Windows Server 2016 lifecycle',
      url: 'https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016',
    },
  ],
};
