import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Privileged access began with people: administrators, suppliers, support teams. Today they are the minority. A 2026 industry survey counted 109 machine identities for every human one, and the organisations asked expected the number of AI agents to grow by 85 percent within a year.',
    },
    {
      kind: 'paragraph',
      text: 'In the same survey, more than half could not consistently apply least privilege to their service accounts. That is the real finding. The new identities are arriving before the old ones are under control.',
    },
    { kind: 'heading', text: 'An agent is a workload with initiative' },
    {
      kind: 'paragraph',
      text: 'An AI agent signs in, reads data and takes actions, like any service. The difference is that it chooses the steps. An agent with broad rights can therefore do something nobody planned, quickly and many times.',
    },
    {
      kind: 'paragraph',
      text: 'It should never borrow a person’s account. If it does, your records will say that person did it.',
    },
    { kind: 'heading', text: 'Five rules that hold up' },
    {
      kind: 'list',
      items: [
        'Give every machine and agent its own identity. No sharing.',
        'Give every identity a named human owner, and review it when that person leaves.',
        'Prefer access that is granted for the task and expires, over a password that lives for years.',
        'Give it the least it needs, and keep reading separate from changing.',
        'Record what it did, in a way that separates the agent from the person who asked.',
      ],
    },
    { kind: 'heading', text: 'Start with the accounts you already have' },
    {
      kind: 'paragraph',
      text: 'You do not need an AI strategy to begin. Take the service accounts in your directory and ask three questions about each: what uses it, who owns it, and when its password last changed.',
    },
    {
      kind: 'paragraph',
      text: 'Accounts that nobody can explain are the first to investigate. Disable them carefully, watch what happens, and remove them when nothing does.',
    },
    { kind: 'heading', text: 'Then make it the normal way' },
    {
      kind: 'paragraph',
      text: 'Add one step to every new project: no service, pipeline or agent goes live without an owner and an entry in the register. It takes minutes at the start. It takes months to rebuild afterwards.',
    },
  ],
  sources: [
    {
      title: '2026 identity security landscape report, Help Net Security',
      url: 'https://www.helpnetsecurity.com/2026/05/14/2026-identity-security-landscape-report/',
    },
    {
      title: 'Securing machine and agentic identities, Palo Alto Networks',
      url: 'https://www.paloaltonetworks.com/blog/identity-security/securing-machine-agentic-identities-modern-pam/',
    },
  ],
};
