import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Privilege Cloud customers are being invited to replace the CPM, the component that changes passwords, with a cloud service called the Secrets Rotation Service. You can run the move yourself from the portal. The last step is one button.',
    },
    {
      kind: 'paragraph',
      text: 'The vendor’s guide is clear about what that button means. Once the move succeeds, you cannot restore the CPM or go back to changing passwords with it. So all the thinking has to happen before you press it.',
    },
    { kind: 'heading', text: 'How the move works' },
    {
      kind: 'list',
      items: [
        'You receive an email when your tenant is eligible. It links to the migration page.',
        'You run readiness checks as often as you need. Password changes carry on as normal.',
        'The service copies your platforms, plugins, accounts and safes in the background.',
        'When everything passes, a seven-day window opens. Start the move inside it, or run the checks again.',
        'You press Migrate. If it fails, the guide sends you to technical support.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Notice what a passed check means. It says your data is ready to copy. It does not say that the new service does everything you use today.',
    },
    { kind: 'heading', text: 'What the new service does not do' },
    {
      kind: 'paragraph',
      text: 'These limits come from the vendor’s own page. It is updated often, so read it again before you decide.',
    },
    {
      kind: 'table',
      caption: 'Limits of the Secrets Rotation Service',
      head: ['If you use this today', 'What the page says'],
      rows: [
        [
          'Rotational groups, where accounts take turns',
          'Not supported. Ordinary account groups are',
        ],
        ['Dual accounts for the Credential Providers', 'Not supported'],
        ['Passwords split between two people', 'Those accounts are not rotated'],
        ['Personal privileged accounts that administrators create for themselves', 'Not supported'],
        ['Changing many passwords at once', 'Only through the REST API'],
        ['Tenants in Jakarta or the UAE', 'Those two AWS regions are not supported'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Dual accounts deserve special care. Applications use them so that a password can change without an outage. If yours rely on them, wait, or redesign that part first.',
    },
    { kind: 'heading', text: 'The change nobody notices' },
    {
      kind: 'paragraph',
      text: 'Some platforms let one person check out a password at a time. With the CPM, teams expect the password to change when it is checked back in. In the new service, it does not, unless one-time passwords are also switched on.',
    },
    {
      kind: 'paragraph',
      text: 'Nothing breaks. No error appears. The password simply stays the same, and the last person who used it still knows it. If your auditor has been told that passwords change after every use, check both settings before you move, and test it after.',
    },
    { kind: 'heading', text: 'Ten questions before you press Migrate' },
    {
      kind: 'list',
      items: [
        'Do we have rotational groups or dual accounts? Which applications depend on them?',
        'Does any platform use split passwords?',
        'Is one-time password switched on wherever check-in and check-out is?',
        'Which of our plugins did we write or change ourselves, and has each been tested with the new service?',
        'Do any scripts call the old interfaces? The vendor lists new ones.',
        'Does every CPM server have the management agent, on its latest version?',
        'Are the accounts mapped to the right connector pools, with more than one server in each?',
        'Have we exported a list of accounts and their last change dates, to compare afterwards?',
        'Who will watch the first full cycle of password changes?',
        'If a critical account fails that night, who can change it by hand, and how?',
      ],
    },
    { kind: 'heading', text: 'Afterwards' },
    {
      kind: 'paragraph',
      text: 'Rotate one test account of each type, not just one in total. Compare the number of accounts with your list. Try a check-out and check-in, and confirm the password really changed. The old CPM stays in place, inactive, until you remove it. The vendor suggests removing it once things are stable.',
    },
    {
      kind: 'paragraph',
      text: 'It is a sensible direction, with fewer servers to look after. Just make it a project, not a button.',
    },
  ],
  sources: [
    {
      title: 'Migrate from CPM to the Secrets Rotation Service',
      url: 'https://docs.cyberark.com/setup/latest/en/ispss-deployment/privilege%20cloud/privcloud-cpm-to-srs-migrate/',
    },
    {
      title: 'Secrets rotation limitations and behaviour changes',
      url: 'https://docs.cyberark.com/privilege-cloud-secrets-rotation/latest/en/content/privilege%20cloud/privcloud-srs-limitations.htm',
    },
  ],
};
