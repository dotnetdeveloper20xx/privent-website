import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'answer',
      text: 'Use SIA for servers, databases and Kubernetes. Use PSM for websites, consoles and desktop applications. Most platforms need both, and they work side by side.',
    },
    {
      kind: 'paragraph',
      text: 'Both open a privileged session that is isolated, controlled and recorded. The difference is how the person gets there, and what has to stand in the middle.',
    },
    { kind: 'heading', text: 'How each one connects' },
    {
      kind: 'diagram',
      caption: 'PSM: the session runs on your server',
      boxes: [
        { name: 'Engineer', text: 'Browser or RDP' },
        { name: 'PSM server', text: 'Runs the client, records it' },
        { name: 'Target', text: 'Any system with a client' },
      ],
      arrows: [{ text: 'opens' }, { text: 'connects' }],
    },
    {
      kind: 'diagram',
      caption: 'SIA: the session goes through the cloud service',
      boxes: [
        { name: 'Engineer', text: 'Their own client' },
        { name: 'IDIRA cloud', text: 'Checks the policy' },
        { name: 'SIA connector', text: 'In your network' },
        { name: 'Target', text: 'Server or database' },
      ],
      arrows: [{ text: 'signs in' }, { text: 'session' }, { text: 'connects' }],
    },
    {
      kind: 'paragraph',
      text: 'With PSM, the client program runs on a Windows server that you look after. That is why PSM can reach almost anything: if a program can be started on that server, it can be turned into a connection.',
    },
    {
      kind: 'paragraph',
      text: 'With SIA, the engineer uses their own terminal, RDP client or database tool. There is no VPN, and nothing in your network listens to the internet. The price is a shorter list of targets.',
    },
    { kind: 'heading', text: 'Which one for which system' },
    {
      kind: 'table',
      caption: 'A starting point for the choice',
      head: ['Target', 'Start with', 'Why'],
      rows: [
        [
          'Windows servers over RDP',
          'SIA',
          'No Remote Desktop licences and no session servers to patch',
        ],
        ['Linux servers over SSH', 'SIA', 'People keep their own terminal'],
        ['Databases', 'SIA', 'People keep their own database tool'],
        ['Kubernetes', 'SIA', 'Built for it'],
        ['Websites and cloud consoles', 'PSM', 'A browser has to run somewhere you control'],
        ['vCenter and ESX', 'PSM', 'The vendor lists both under PSM'],
        ['Desktop applications', 'PSM', 'The program must run on the PSM server'],
        [
          'Network devices over SSH',
          'PSM for SSH, for now',
          'The vendor’s list of use cases puts them there. Check it again, because it is from late 2024',
        ],
      ],
    },
    { kind: 'heading', text: 'The question behind the question' },
    {
      kind: 'paragraph',
      text: 'Choosing SIA does not decide how the credentials work. SIA can do two different things, and people mix them up.',
    },
    {
      kind: 'list',
      items: [
        'Vaulted: the account is in a Safe, and the Safe permissions decide who may use it. This is the easy first step, because your Safes stay as they are.',
        'Zero standing privilege: no account waits on the server. SIA creates a temporary user for the session, or a short-lived certificate for Linux, and it is gone afterwards.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Start with vaulted access on the systems you already manage. Move one group at a time to zero standing privilege when the policies are clear.',
    },
    { kind: 'heading', text: 'If you use PSM for SSH in the cloud' },
    {
      kind: 'paragraph',
      text: 'The vendor has announced that PSM for SSH reaches the end of its life in Privilege Cloud on 31 August 2027, and that new tenants cannot install it from 1 March 2027. Self-hosted is not affected. If your Linux teams use it, SIA is the direction, so plan that move before you design anything new.',
    },
    { kind: 'heading', text: 'Checks before you decide' },
    {
      kind: 'steps',
      items: [
        {
          title: 'List the targets by type',
          text: 'Not by team. The type decides which one can reach it.',
        },
        {
          title: 'Ask how people work today',
          text: 'Database administrators will not give up their own tool for a slower one. SIA helps here.',
        },
        {
          title: 'Count your recordings',
          text: 'Find out where auditors look at sessions today, and show them the new place.',
        },
        {
          title: 'Check the network',
          text: 'SIA needs a connector that can call out on 443 and reach the target. PSM needs the target ports from the PSM server.',
        },
        {
          title: 'Look for strange connections',
          text: 'Every custom PSM connector is a system that stays on PSM until somebody proves otherwise.',
        },
      ],
    },
    { kind: 'heading', text: 'Common mistakes' },
    {
      kind: 'list',
      items: [
        'Moving everything to SIA because it is newer, and finding the web consoles at the end.',
        'Running one SIA connector for each network. The vendor recommends at least two in a pool.',
        'Putting the SIA connector on a busy PSM server. The vendor recommends a machine of its own.',
        'Thinking SIA replaces password changes. It does not.',
      ],
    },
    { kind: 'article', slug: 'why-sia-does-not-replace-the-cpm' },
  ],
  sources: [
    {
      title: 'Learn about Secure Infrastructure Access',
      url: 'https://docs.cyberark.com/setup/latest/en/privileged-access/getstarted/learn-about-sia/',
    },
    {
      title: 'Which product for which session: use cases',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/mapping-session-management-use-cases/ba-p/1430439',
    },
    {
      title: 'PSM for SSH in Privilege Cloud: the announcement',
      url: 'https://live.paloaltonetworks.com/t5/pam-saas-articles/action-needed-privilege-cloud-session-manager-for-ssh-psmp/ta-p/1432257',
    },
  ],
};
