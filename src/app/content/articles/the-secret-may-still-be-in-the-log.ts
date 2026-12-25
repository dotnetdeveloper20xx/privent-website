import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Most security updates are finished when the new version is running. Three of the advisories published on 9 December 2026 are not. If you installed your platform with the vendor’s deployment automation, a secret may be sitting in a log file, and the upgrade leaves it there.',
    },
    { kind: 'heading', text: 'What the advisories say' },
    {
      kind: 'paragraph',
      text: 'The automation that installs the Vault, PVWA and PSM could write sensitive information into logs. Anybody who can read those logs could read it. The vendor has fixed the automation and says it knows of no attacks. It also says, on each page, that upgrading does not remove what was already written.',
    },
    {
      kind: 'table',
      caption: 'The three log advisories and where each is fixed',
      head: ['Component', 'Advisory', 'Fixed in'],
      rows: [
        ['Vault', 'CVE-2026-0336', '15.2.6, 14.6.11, 14.2.13, 14.0.14'],
        ['PVWA', 'CVE-2026-0338', '15.2.4, 14.6.7, 14.2.9, 14.0.11'],
        ['PSM', 'CVE-2026-0337', '15.2.3, 14.6.5, 14.2.6'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Version 15.0 is affected in all three cases and has no patch of its own. The way out is 15.2.',
    },
    { kind: 'heading', text: 'Does this apply to you?' },
    {
      kind: 'paragraph',
      text: 'Only if the deployment automation was used. If somebody installed each component by hand with the normal installer, the advisories say you are not affected.',
    },
    {
      kind: 'paragraph',
      text: 'The trouble is that people do not always know. The person who built the platform may have left, or it may have been a partner. Look for the evidence instead of asking from memory: old build pipelines, deployment job history, project handover documents and scripts left on the servers.',
    },
    {
      kind: 'paragraph',
      text: 'Think about servers that no longer exist, too. A log may have outlived the server it came from.',
    },
    { kind: 'heading', text: 'Where the copies are' },
    {
      kind: 'paragraph',
      text: 'The advisories name two places: the Windows event logs, and the output of the deployment jobs. Those are the originals. Logs travel, so follow them.',
    },
    {
      kind: 'list',
      items: [
        'Your SIEM, if it collects Windows events from these servers',
        'The history of the tool that ran the deployment',
        'Backups and snapshots of the servers',
        'Tickets, emails and shared folders where somebody attached a log to ask for help',
        'Files sent to a supplier or to support',
      ],
    },
    { kind: 'heading', text: 'What to do, in order' },
    {
      kind: 'list',
      items: [
        'Upgrade first, so that the next deployment does not write the secret again.',
        'Change the administrator password that each advisory names: the Vault’s, the PVWA’s and the PSM’s. This is the step that makes the old logs harmless.',
        'Check whether the old password was used anywhere else.',
        'Find the logs, and delete them or restrict who can read them.',
        'Ask the owner of your SIEM and backups how long those copies are kept.',
        'Record what you changed, and when.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'If you can do only one thing today, change the passwords. Deleting logs is worth doing, but you can never be certain that you found every copy.',
    },
    { kind: 'heading', text: 'Be careful before you delete' },
    {
      kind: 'paragraph',
      text: 'Logs are also evidence. Your organisation may have to keep them for a set time, and an investigation may need them. Speak to whoever owns log retention. Restricting access is often the better choice, and the advisory accepts either.',
    },
    {
      kind: 'paragraph',
      text: 'Then look at who signed in with that administrator account since the day the platform was built. If a sign-in has no explanation, treat it as an incident.',
    },
    { kind: 'heading', text: 'A question for your next audit' },
    {
      kind: 'paragraph',
      text: '“Did we use the deployment automation, and did we change the passwords afterwards?” It takes a minute to ask. A version number on a report will not answer it.',
    },
  ],
  sources: [
    {
      title: 'CVE-2026-0336, Vault deployment logs',
      url: 'https://security.paloaltonetworks.com/CVE-2026-0336',
    },
    {
      title: 'CVE-2026-0338, PVWA deployment logs',
      url: 'https://security.paloaltonetworks.com/CVE-2026-0338',
    },
    {
      title: 'CVE-2026-0337, PSM deployment logs',
      url: 'https://security.paloaltonetworks.com/CVE-2026-0337',
    },
  ],
  checked: '25 December 2026',
};
