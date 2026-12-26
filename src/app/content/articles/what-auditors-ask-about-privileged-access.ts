import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Audit questions about privileged access can sound technical. Underneath, they are nearly always the same five questions. If you run Idira (CyberArk), most of the answers are already in the platform. The work is in finding them before you are asked.',
    },
    { kind: 'heading', text: 'Who has privileged access, and why?' },
    {
      kind: 'paragraph',
      text: 'ISO 27001:2022 has a specific control for this, Annex A 8.2, which expects privileged access rights to be restricted and managed. Be ready to show a current list, an owner for each account and a reason for each right.',
    },
    {
      kind: 'paragraph',
      text: 'Expect a second question behind it: what is not on the list? A vault report shows what the vault knows. Compare it with your directory, your cloud accounts and your server inventory, and be open about the gap. An auditor who finds it for you will ask what else you did not mention.',
    },
    { kind: 'heading', text: 'When did you last review it?' },
    {
      kind: 'paragraph',
      text: 'For financial organisations covered by the EU’s Digital Operational Resilience Act (DORA), the rules are precise. Access rights must be reviewed at least once a year, and at least every six months for systems that support critical or important functions.',
    },
    {
      kind: 'paragraph',
      text: 'A review means that somebody could have said no. If every line in the last three reviews was approved, be ready to explain how the reviewer decided.',
    },
    { kind: 'heading', text: 'Is access given only when it is needed?' },
    {
      kind: 'paragraph',
      text: 'The same DORA rules say privileged, emergency and administrator access should be assigned on a need-to-use or ad-hoc basis. Permanent administrator rights are the first place an auditor is likely to look.',
    },
    {
      kind: 'paragraph',
      text: 'You may not be able to remove them all. Then show the plan: which accounts still have permanent rights, why, and which ones are next.',
    },
    { kind: 'heading', text: 'How do administrators prove who they are?' },
    {
      kind: 'paragraph',
      text: 'DORA requires strong authentication for privileged access. It also asks for dedicated accounts for administrative work where possible, and automated privileged access management where feasible and appropriate. Shared accounts should be limited, and you must still be able to say which person used one.',
    },
    {
      kind: 'paragraph',
      text: 'Check every way in, not only the main one. An old sign-in method that was never switched off counts as a way in.',
    },
    { kind: 'heading', text: 'Can you show me?' },
    {
      kind: 'paragraph',
      text: 'This is where many teams struggle. The control exists, but the evidence takes a week to collect.',
    },
    {
      kind: 'table',
      caption: 'The evidence to have ready, and where it usually is',
      head: ['Evidence', 'Where to look in an Idira (CyberArk) platform'],
      rows: [
        [
          'A list of privileged accounts, with owners',
          'The accounts inventory report, matched with your own register of owners',
        ],
        [
          'The date and result of the last access review',
          'The entitlement report, and the record of the review itself',
        ],
        [
          'Who approved access, and when it ended',
          'Requests and approvals, where dual control is switched on',
        ],
        [
          'What an administrator did on a sensitive system',
          'Session recordings and their activity log',
        ],
        [
          'Proof that passwords really change',
          'The compliance status report, including the failures',
        ],
        [
          'Proof that leavers lost their access',
          'Directory records, compared with the entitlement report',
        ],
        [
          'The result of the last recovery test',
          'Your own test record. The platform will not write it for you',
        ],
      ],
    },
    { kind: 'heading', text: 'Three answers that cause trouble' },
    {
      kind: 'list',
      items: [
        '“All passwords are changed every day.” Check the failures before you say it. One account that has not changed for a year undoes the sentence.',
        '“Everything is recorded.” Pick a session from last month and play it. Then find out how long recordings are really kept.',
        '“The supplier takes care of that.” You can give the work to a supplier. You remain responsible for it, and the auditor will ask how you check.',
      ],
    },
    { kind: 'heading', text: 'A useful exercise' },
    {
      kind: 'paragraph',
      text: 'Choose one critical system and one administrator. Give yourself an hour to answer all five questions with evidence. Whatever you cannot find in that hour is your list of things to fix.',
    },
    {
      kind: 'paragraph',
      text: 'This article is general information, not legal advice. Check which rules apply to your organisation.',
    },
  ],
  sources: [
    {
      title: 'Commission Delegated Regulation (EU) 2024/1774, Article 21: access control',
      url: 'https://www.springlex.eu/en/packages/dora/rts-rmf-regulation/article-21/',
    },
    {
      title: 'ISO 27001 control A.8.2: privileged access rights, Advisera',
      url: 'https://advisera.com/iso27001/control-8-2-privileged-access-rights/',
    },
  ],
};
