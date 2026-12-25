import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Teams fall behind on versions for a good reason. The platform holds the keys to everything, so nobody wants to be the one who breaks it. Each year of waiting makes the next upgrade larger.',
    },
    { kind: 'paragraph', text: 'A good upgrade is dull. Here is how to get there.' },
    { kind: 'heading', text: 'Know what you have' },
    {
      kind: 'paragraph',
      text: 'List every component, its version, its server and its operating system. Include the parts people forget: the disaster recovery vault, the second connector server, the backup utility, the custom plugins. The list often shows a problem before the upgrade does.',
    },
    { kind: 'heading', text: 'Read the path, then read it again' },
    {
      kind: 'paragraph',
      text: 'You may not be able to jump straight to the version you want. Check the supported path and the order of components in the vendor’s documentation for your exact versions, and check operating system support at the same time.',
    },
    { kind: 'heading', text: 'Prove the backup' },
    {
      kind: 'paragraph',
      text: 'A backup you have not restored is a hope. Restore it somewhere safe. Confirm that you can find the recovery keys, and that more than one person knows the procedure.',
    },
    { kind: 'heading', text: 'Rehearse' },
    {
      kind: 'paragraph',
      text: 'Run the whole upgrade in a test environment that resembles production, with the same plugins and the same integrations. Time each step. The rehearsal is where you learn that the change window is an hour too short.',
    },
    { kind: 'heading', text: 'Use your disaster recovery site' },
    {
      kind: 'paragraph',
      text: 'One approach suggested in the user community is to upgrade the recovery site first, test it, fail over to it, upgrade the main site, and then fail back. It takes longer to plan. It also means users have somewhere to go if the main site has a bad evening.',
    },
    { kind: 'heading', text: 'Agree the point of no return' },
    {
      kind: 'paragraph',
      text: 'Decide in advance at what time, and for what reason, you will go back. Name the person who makes that call. Nobody makes good decisions about this at three in the morning.',
    },
    { kind: 'heading', text: 'Test like a user' },
    {
      kind: 'list',
      items: [
        'Sign in with multi-factor authentication',
        'Open a recorded session to a server, a database and one awkward application',
        'Retrieve a password with approval',
        'Verify, change and reconcile one account of each important type',
        'Check that events still reach your SIEM',
        'Fail over, and fail back',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Keep the results. They are the evidence your auditor will ask for, and the starting point for the next upgrade.',
    },
  ],
  sources: [
    {
      title: 'The vendor’s upgrade documentation, to read for your exact version',
      url: 'https://docs.cyberark.com/pam-self-hosted/latest/en/content/pas%20inst/considerations-before-upgrading.htm',
    },
    {
      title: 'Community discussion: upgrading disaster recovery components',
      url: 'https://live.paloaltonetworks.com/t5/pam-self-hosted-discussions/dr-components-upgrade/td-p/1423328',
    },
  ],
};
