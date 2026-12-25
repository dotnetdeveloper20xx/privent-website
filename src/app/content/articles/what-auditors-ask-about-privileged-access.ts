import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  byline: '[[Author and date]]',
  blocks: [
    {
      kind: 'paragraph',
      text: 'Audit questions about privileged access can sound technical. Underneath, they are nearly always the same five questions.',
    },
    { kind: 'heading', text: 'Who has privileged access, and why?' },
    {
      kind: 'paragraph',
      text: 'ISO 27001:2022 has a specific control for this, Annex A 8.2, which expects privileged access rights to be restricted and managed. Be ready to show a current list, an owner for each account and a reason for each right.',
    },
    { kind: 'heading', text: 'When did you last review it?' },
    {
      kind: 'paragraph',
      text: 'For financial organisations covered by the EU’s Digital Operational Resilience Act (DORA), the rules are precise. Access rights must be reviewed at least once a year, and at least every six months for systems that support critical or important functions.',
    },
    { kind: 'heading', text: 'Is access given only when it is needed?' },
    {
      kind: 'paragraph',
      text: 'The same DORA rules say privileged, emergency and administrator access should be assigned on a need-to-use or ad-hoc basis. Permanent administrator rights are the first place an auditor is likely to look.',
    },
    { kind: 'heading', text: 'How do administrators prove who they are?' },
    {
      kind: 'paragraph',
      text: 'DORA requires strong authentication for privileged access. It also asks for dedicated accounts for administrative work where possible, and automated privileged access management where feasible and appropriate.',
    },
    { kind: 'heading', text: 'Can you show me?' },
    {
      kind: 'paragraph',
      text: 'This is where many teams struggle. The control exists, but the evidence takes a week to collect. Try to have these ready at any time:',
    },
    {
      kind: 'list',
      items: [
        'A list of privileged accounts, with owners',
        'The date and outcome of the last access review',
        'Records of who approved access and when it ended',
        'Session records for a sample of sensitive systems',
        'Proof that leavers lost their access promptly',
        'The result of your last recovery test',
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
