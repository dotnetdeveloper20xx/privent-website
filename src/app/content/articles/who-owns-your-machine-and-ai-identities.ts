import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'If your organisation has started to use AI agents, somebody will soon ask you who controls what they can do. The question lands with the privileged access team, because an agent that can change things is a privileged user.',
    },
    {
      kind: 'paragraph',
      text: 'There is now something solid to build on. The US standards body NIST has proposed ten rules for giving agents an identity, and Palo Alto Networks has built part of its own answer into Prisma AIRS. Here is what they say, and where to start.',
    },
    { kind: 'heading', text: 'Why an agent is not just another service account' },
    {
      kind: 'paragraph',
      text: 'An AI agent signs in, reads data and takes actions, like any service. The difference is that it chooses the steps. Give it broad rights and it can do something nobody planned, quickly and many times.',
    },
    {
      kind: 'paragraph',
      text: 'It can also be talked into things. A sentence hidden in a document or an email may be read as an instruction. You cannot fully prevent that inside the agent. So the limits have to sit outside it, where a clever sentence cannot reach.',
    },
    { kind: 'heading', text: 'What NIST proposes' },
    {
      kind: 'paragraph',
      text: 'These are proposals, not a standard, and NIST says today’s technology will not meet all of them yet. They are still the clearest checklist we have seen. In plain words:',
    },
    {
      kind: 'table',
      caption: 'The ten ideas, and the question each one asks you',
      head: ['Idea', 'Ask yourself'],
      rows: [
        ['Its own identity', 'Can we tell this agent apart from people and from other agents?'],
        [
          'A link to who asked',
          'Do we know on whose behalf it acted? Can it ever have more rights than that person?',
        ],
        ['No permanent rights', 'What can it do when it is idle? The answer should be nothing'],
        ['Short-lived access', 'Does its access end by itself, and can we end it now?'],
        ['A person for risky steps', 'Which actions need a human to say yes?'],
        ['A signed task', 'Is there a record of what it was asked to do, and the limits?'],
        ['Rules outside the agent', 'If its instructions are hijacked, do the limits still hold?'],
        [
          'Clear decisions',
          'Is access decided by fixed rules, and not by another model’s opinion?',
        ],
        ['Watching', 'Would we notice if it did a hundred times more than usual?'],
        ['Records that cannot be changed', 'Could we prove afterwards what it did?'],
      ],
    },
    { kind: 'heading', text: 'What Idira offers now' },
    {
      kind: 'paragraph',
      text: 'Palo Alto Networks has made the first part of Agent Identity Security available in Prisma AIRS. Each agent gets its own identity and a short-lived token. A gateway checks the user, the agent and the tool before a request goes through, and keeps a record that separates the agent from the person.',
    },
    {
      kind: 'paragraph',
      text: 'Read the announcement closely before you plan around it. It describes a first phase, and marks some items as coming soon. Ask which of them you can use today, with your licence.',
    },
    {
      kind: 'paragraph',
      text: 'You do not have to wait for any product. Most of what goes wrong with agents goes wrong because of an ordinary account with too many rights.',
    },
    { kind: 'heading', text: 'The older problem underneath' },
    {
      kind: 'paragraph',
      text: 'Agents are arriving on top of accounts that were never under control. In a 2026 survey for the vendor, organisations had 109 machine identities for every human one. More than half could not consistently apply least privilege to their service accounts.',
    },
    {
      kind: 'paragraph',
      text: 'So the first useful step is not about AI at all. Take the service accounts in your directory, and ask three questions about each: what uses it, who owns it, and when its password last changed. Accounts that nobody can explain are the first to investigate. Disable them carefully, watch what happens, and remove them when nothing does.',
    },
    { kind: 'heading', text: 'Which part of Idira does what' },
    {
      kind: 'table',
      caption: 'Machines and agents, and the product that fits',
      head: ['The identity', 'What usually fits'],
      rows: [
        ['A service account in your directory', 'The vault, with automatic password changes'],
        ['An application that needs a password', 'Credential Providers, or Secrets Manager'],
        [
          'Secrets kept in a cloud provider’s own store',
          'Secrets Hub, which keeps them in step with the vault',
        ],
        [
          'A pipeline or a container',
          'Secrets Manager, with an identity for the workload and no stored key',
        ],
        ['An AI agent', 'Agent Identity Security, where your licence includes it'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Protection for agents and machines is a separate licence on most packages. The first two rows are where most companies still have work to do, and many already own what they need.',
    },
    { kind: 'heading', text: 'Six rules that hold up' },
    {
      kind: 'list',
      items: [
        'Give every machine and agent its own identity. An agent must never borrow a person’s account, or your records will say that person did it.',
        'Give each one a named human owner, and review it when that person leaves.',
        'Prefer access that is granted for the task and expires. An API key that never ends is a password that never changes.',
        'Keep reading separate from changing. Let an agent read widely before you let it change anything.',
        'Put a person in front of actions that cannot be undone: payments, deletions, new accounts, new rights.',
        'Put the limits in the system the agent calls, not in the instructions you give the agent.',
      ],
    },
    { kind: 'heading', text: 'If agents are already running' },
    {
      kind: 'list',
      items: [
        'Ask each team which agents it uses, including the ones that came inside a product you already had.',
        'Find out how each one signs in. Look for shared keys, personal accounts and keys kept in a file.',
        'Rank them by what they can change, not by how clever they are.',
        'Take the most powerful one, and give it its own identity, an owner and an end date. Use it as the pattern for the rest.',
      ],
    },
    { kind: 'heading', text: 'Then make it the normal way' },
    {
      kind: 'paragraph',
      text: 'Add one step to every new project: no service, pipeline or agent goes live without an owner and an entry in the register. It takes minutes at the start. It takes months to rebuild afterwards.',
    },
  ],
  sources: [
    {
      title: 'NIST: design tenets for agent identity',
      url: 'https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems',
    },
    {
      title: 'Idira Agent Identity Security in Prisma AIRS',
      url: 'https://www.paloaltonetworks.com/blog/identity-security/idira-agent-identity-security-now-ga-for-prisma-airs/',
    },
    {
      title: 'Why agents need privilege control and not only single sign-on',
      url: 'https://www.paloaltonetworks.com/blog/identity-security/agentic-identity-security-privilege-control-vs-sso/',
    },
    {
      title: '2026 identity security landscape report, Help Net Security',
      url: 'https://www.helpnetsecurity.com/2026/05/14/2026-identity-security-landscape-report/',
    },
  ],
};
