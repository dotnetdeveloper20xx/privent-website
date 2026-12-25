import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  byline: '[[Author and date]]',
  blocks: [
    {
      kind: 'paragraph',
      text: 'Privileged access platforms are often installed carefully and then left alone. People move on, systems change and small exceptions become permanent. The platform still runs, so nobody looks closely.',
    },
    { kind: 'paragraph', text: 'Here are seven signs that it is time to look.' },
    { kind: 'heading', text: '1. Nobody can explain the design' },
    {
      kind: 'paragraph',
      text: 'If the original documents are missing and the people who built it have left, every change becomes a guess.',
    },
    { kind: 'heading', text: '2. You cannot say what is missing' },
    {
      kind: 'paragraph',
      text: 'Knowing how many accounts are in the vault is easy. Knowing how many should be there is the harder and more important number.',
    },
    { kind: 'heading', text: '3. Failed rotations are normal' },
    {
      kind: 'paragraph',
      text: 'A few failures need fixing. A long list that everyone ignores means some passwords are not being changed, and nobody is sure which.',
    },
    { kind: 'heading', text: '4. Administrators have another way in' },
    {
      kind: 'paragraph',
      text: 'Shared spreadsheets, saved passwords and direct logins usually mean the secure route is too slow. That is a design problem, not a discipline problem.',
    },
    { kind: 'heading', text: '5. Everyone has access to everything' },
    {
      kind: 'paragraph',
      text: 'Safes that were opened up “for now” rarely close by themselves. Review who can retrieve what, and why.',
    },
    { kind: 'heading', text: '6. You have never tested recovery' },
    {
      kind: 'paragraph',
      text: 'When the platform is down, how do people reach critical systems? If the answer is not written down and rehearsed, you have a plan only in theory.',
    },
    { kind: 'heading', text: '7. Upgrades keep being postponed' },
    {
      kind: 'paragraph',
      text: 'Each delay makes the next upgrade larger and riskier. The usual cause is not time. It is a lack of confidence in what will happen.',
    },
    { kind: 'heading', text: 'How many did you recognise?' },
    {
      kind: 'paragraph',
      text: 'One or two is common and usually quick to improve. If you recognised four or more, start with the areas that would hurt most in an incident: recovery, coverage and access to safes.',
    },
  ],
  sources: [],
};
