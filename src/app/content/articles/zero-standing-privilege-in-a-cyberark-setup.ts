import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Ask a vendor about the direction of privileged access and you will hear the same phrase: zero standing privilege. It means that nobody, and nothing, holds powerful rights all day. You get them for a task, and then they are gone.',
    },
    {
      kind: 'paragraph',
      text: 'The idea is not new. The pressure is. Attacks move faster, auditors ask about permanent rights, and the tools can now do it for servers, databases and cloud. Here is what it changes in an Idira (CyberArk) setup that already works, and how to start without stopping the business.',
    },
    { kind: 'heading', text: 'A vaulted password is not the same thing' },
    {
      kind: 'paragraph',
      text: 'Many teams believe they have done this, because administrator passwords are in the vault and change every night. That is good work, and it solves a different problem. The password is safe. The account behind it still exists, and it still has full rights at three in the morning when nobody needs it.',
    },
    {
      kind: 'table',
      caption: 'Three stages, and what an attacker finds',
      head: ['Stage', 'What exists when nobody is working'],
      rows: [
        ['Shared passwords', 'A powerful account, and a password many people know'],
        ['Vaulted accounts', 'A powerful account, with a password nobody knows'],
        ['Access on request', 'Either no account, or an account with no rights'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Each stage is better than the one before. The middle one is where most organisations are, and it is a respectable place to be. The question is which accounts deserve the third.',
    },
    { kind: 'heading', text: 'What happens during a session' },
    {
      kind: 'paragraph',
      text: 'In Idira, this is the job of Secure Infrastructure Access, or SIA. It sits beside the parts you know and does not replace the vault.',
    },
    {
      kind: 'table',
      caption: 'The same task, done two ways',
      head: ['Step', 'With a vaulted account', 'Without standing rights'],
      rows: [
        [
          'The administrator asks to connect',
          'The safe’s permissions decide',
          'A policy decides, by who they are, what they need and when',
        ],
        [
          'The account',
          'Already exists, with full rights',
          'A temporary user is created on the target. On Linux, a certificate that soon expires',
        ],
        ['During the session', 'Isolated and recorded', 'Isolated and recorded'],
        [
          'Afterwards',
          'The password is changed, if the platform is set to do so',
          'The temporary user is deleted',
        ],
        ['What is left behind', 'An account that can be attacked', 'Nothing to attack'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'According to the documentation, this works today for Windows, Linux and the common databases. For Kubernetes it lists vaulted access only. For web pages, cloud consoles in a browser, vCenter and other desktop tools, the vendor still recommends PSM.',
    },
    {
      kind: 'paragraph',
      text: 'So most Idira (CyberArk) customers will run both ways side by side for years. That is a sensible design, not a failure.',
    },
    { kind: 'heading', text: 'What changes in your setup' },
    {
      kind: 'list',
      items: [
        'Safes matter less for this access, and policies matter more. Somebody has to own those policies and review them, as they do with safes today.',
        'There is less to rotate. An account that does not exist needs no password change and no reconcile account.',
        'A new powerful account appears. For databases and Windows, the service needs a strong account that is allowed to create the temporary users. Treat it as one of your most dangerous accounts: in the vault, rotated, and used by nothing else.',
        'Your monitoring will see new user names that live for an hour. Tell the security team first, or they will open an incident.',
        'Audit questions change. “Who has access?” becomes “who could get it, and who did?” Prepare a report for each.',
        'Licences differ. On some SaaS packages this is included, and on others it is an extra. The vaulted way works with a self-hosted vault too. For databases, the documentation asks for a strong account in Privilege Cloud or in the service itself, so ask what applies if you are self-hosted.',
      ],
    },
    { kind: 'heading', text: 'A number you can show the board' },
    {
      kind: 'paragraph',
      text: 'Palo Alto Networks has suggested a simple measure, which it calls the mean trust window. Pick one important route, for example administration of your production cloud. List every person, service and agent that can use it. For each one, work out how many hours a day the right was usable, on average, over the last 30 days. Then take the average.',
    },
    {
      kind: 'table',
      caption: 'An example of our own, with made-up numbers',
      head: ['Who', 'Access', 'Hours a day'],
      rows: [
        ['Administrator A', 'Permanent', '24'],
        ['Administrator B', 'Permanent', '24'],
        ['Administrator C', 'On request, about an hour a day', '1'],
        ['Backup service', 'Permanent', '24'],
        ['Average', '', '18.25'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Move administrators A and B to the same arrangement as C, and the average falls to 6.75. Nobody lost the ability to work. You closed the door for most of the day.',
    },
    {
      kind: 'paragraph',
      text: 'Always show a second number beside it: how many still have permanent access. An average can hide one account that is open day and night. Here the count goes from three to one, and that one is worth a conversation of its own.',
    },
    {
      kind: 'paragraph',
      text: 'The vendor offers this as a proposal, not a standard. There is no target figure, and it says nothing about how powerful the access is. Use it to show direction.',
    },
    { kind: 'heading', text: 'Where to start' },
    {
      kind: 'paragraph',
      text: 'Do not begin with everything. Begin with the 20 to 50 accounts that would hurt most in the wrong hands.',
    },
    {
      kind: 'list',
      items: [
        'Domain and cloud administrators. There are few of them, the owners are easy to find, and nothing else lowers risk as quickly.',
        'Shared accounts on servers, databases and network devices, once the first group works.',
        'Service accounts and older applications last. They need an owner, a test and usually a change window.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'If those accounts are not in the vault yet, put them there first. Access on request is built on top of control. It is not a way around it.',
    },
    { kind: 'heading', text: 'Before you take anything away' },
    {
      kind: 'list',
      items: [
        'Look at how the access is really used. The session records tell you who connects, how often and for how long. Rights nobody has used for 90 days are the easy ones.',
        'Agree who approves. If every request waits for one manager, people will ask for permanent access back within a week.',
        'Let routine work through without an approval, but with a reason and a recording. Save approvals for the risky things.',
        'Give enough time. Access that ends in the middle of a job teaches people to avoid the system.',
        'Sit with two or three administrators while they use it. If the safe way is slower than the old way, they will find the old way again.',
      ],
    },
    { kind: 'heading', text: 'Keep a way in' },
    {
      kind: 'paragraph',
      text: 'The vendor’s advice is the same as ours: keep the strongest accounts for emergencies, such as the built-in administrator and root, in the vault with a password that changes. Do not remove those.',
    },
    {
      kind: 'paragraph',
      text: 'Some access must work when everything else has failed. Keep a very small number of emergency accounts, held outside the normal route, sealed and watched. Use one on purpose twice a year. An emergency account you have never tested is only a hope, and one that people use every week is not for emergencies.',
    },
    { kind: 'heading', text: 'What it does not solve' },
    {
      kind: 'paragraph',
      text: 'Access on request does not help if the request is approved without a look, if the rights are far wider than the task, or if a script keeps its own permanent key beside it. It also does not fix a system that knows only one kind of user, an administrator with full rights. For those, a vaulted account and a recorded session are still the right answer. Say so openly in your plan.',
    },
    { kind: 'heading', text: 'The first month' },
    {
      kind: 'list',
      items: [
        'Week 1: choose one route and count who has permanent access to it.',
        'Week 2: look at real use, and remove the rights that nobody used.',
        'Week 3: move two willing administrators to access on request.',
        'Week 4: fix what annoyed them, then move the rest of that team.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Then report the two numbers, before and after. It is one of the few security figures a board can understand at first sight.',
    },
  ],
  sources: [
    {
      title: 'How Secure Infrastructure Access works',
      url: 'https://docs.cyberark.com/setup/latest/en/content/privileged-access/getstarted/learn-about-sia.htm',
    },
    {
      title: 'Reduce standing access',
      url: 'https://docs.cyberark.com/setup/latest/en/ispss-deployment/getstarted/dpa/dpa_reduce_standing_access/',
    },
    {
      title: 'Database access without standing privilege',
      url: 'https://docs.cyberark.com/setup/latest/en/privileged-access/db/dpa-database-manage-zsp/',
    },
    {
      title: 'The mean trust window, Palo Alto Networks',
      url: 'https://www.paloaltonetworks.com/blog/identity-security/zero-standing-privileges-mean-trust-window/',
    },
    {
      title: 'Identity security trends for 2027, Palo Alto Networks',
      url: 'https://www.paloaltonetworks.com/blog/identity-security/identity-security-trends-2027/',
    },
    {
      title: 'How to fast-track your PAM deployment, CyberArk',
      url: 'https://www.cyberark.com/resources/blog/how-to-fast-track-your-pam-deployment-for-rapid-risk-reduction',
    },
  ],
};
