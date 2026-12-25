import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Most platforms are bought to protect every privileged account. Many then stop at the first few hundred. The technology is rarely the reason. The order is.',
    },
    { kind: 'heading', text: 'Wave one: the keys to everything' },
    {
      kind: 'paragraph',
      text: 'Begin with the accounts that would hurt most in the wrong hands: domain administrators and cloud administrators. There are few of them, their owners are easy to find, and protecting them lowers your risk more than anything that follows.',
    },
    { kind: 'heading', text: 'Wave two: the shared accounts everyone relies on' },
    {
      kind: 'paragraph',
      text: 'Next come the built-in accounts on widely used platforms: servers, databases, network devices. They tend to share passwords, they are rarely changed and nobody feels responsible for them.',
    },
    { kind: 'heading', text: 'Wave three: everything that needs a conversation' },
    {
      kind: 'paragraph',
      text: 'Service accounts, older applications and anything with a password written in a configuration file. These need an owner, a test and usually a change window. Leave time for them.',
    },
    { kind: 'heading', text: 'Before every wave' },
    {
      kind: 'list',
      items: [
        'Agree who owns each account. An account without an owner is a decision waiting to be made.',
        'Find out what uses the password. Services, scheduled tasks and scripts fail quietly after a rotation.',
        'Test verify, change and reconcile on a system that does not matter.',
        'Write down the way back, and who can decide to take it.',
        'Tell the administrators what will change for them, and show them before the day.',
      ],
    },
    { kind: 'heading', text: 'Bring the people with you' },
    {
      kind: 'paragraph',
      text: 'If the secure way is slower than the old way, people will find the old way again. Sit with two or three administrators, watch how they work and remove the extra clicks. An hour of this saves weeks of chasing exceptions.',
    },
    { kind: 'heading', text: 'Make it repeatable' },
    {
      kind: 'paragraph',
      text: 'After the first wave, write the steps down as if you were leaving tomorrow. After the second, hand them to someone else and watch. By the third, onboarding should be a routine task and no longer a project.',
    },
    {
      kind: 'paragraph',
      text: 'Report what each wave achieved in terms the business understands: which systems are now protected, and which risk has gone.',
    },
  ],
  sources: [
    {
      title: 'How to fast-track your PAM deployment for rapid risk reduction, CyberArk',
      url: 'https://www.cyberark.com/resources/blog/how-to-fast-track-your-pam-deployment-for-rapid-risk-reduction',
    },
  ],
};
