import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Every estate has one. The old trading application, the building controls, the appliance with a web page for a login. It holds a powerful account, and it is the one exception on every audit report.',
    },
    {
      kind: 'paragraph',
      text: 'A custom plugin can bring it under control. It can also become the thing nobody dares to touch. The difference is in how it is built.',
    },
    { kind: 'heading', text: 'First, check that you need one' },
    {
      kind: 'paragraph',
      text: 'Look for an existing platform before writing anything. Check the vendor marketplace, which now lives inside the Idira platform, then ask whether the system can use a directory account instead of its own. The best plugin is the one you did not have to maintain.',
    },
    {
      kind: 'table',
      caption: 'Before you decide to build',
      head: ['If this is true', 'Consider this first'],
      rows: [
        [
          'The system can use Active Directory',
          'Move the account there, and use a standard platform',
        ],
        [
          'It runs on Linux and uses normal accounts',
          'The standard Unix platform, with its settings adjusted',
        ],
        [
          'It has an API for changing passwords',
          'A plugin that calls the API. It breaks less than one that reads a screen',
        ],
        [
          'It has only a web page or a terminal screen',
          'A custom plugin, and an owner who will test it at every upgrade',
        ],
        ['Nobody can say who uses the account', 'Do not build yet. Find out first'],
      ],
    },
    { kind: 'heading', text: 'What a plugin must do' },
    {
      kind: 'paragraph',
      text: 'Changing a password is a third of the job. A complete plugin does three things:',
    },
    {
      kind: 'list',
      items: [
        'Verify: confirm that the stored password still works.',
        'Change: set a new one and prove that it took effect.',
        'Reconcile: repair the account when the two no longer match.',
      ],
    },
    { kind: 'paragraph', text: 'Skip the third and every mismatch becomes a phone call at night.' },
    { kind: 'heading', text: 'Design for the moment it fails halfway' },
    {
      kind: 'paragraph',
      text: 'The dangerous failure is not the one that changes nothing. It is the one where the target accepts the new password and the plugin then stops, so the vault keeps the old one. Now nobody has the right password.',
    },
    {
      kind: 'list',
      items: [
        'Check everything that can be checked before the change: the connection, the rights, the path to each command.',
        'Put as little as possible between the change and the confirmation.',
        'Return a different error code for each cause. “Failed” tells the person on call nothing.',
        'Never write the password to a log, even in debug mode. Check this by reading the log yourself.',
      ],
    },
    { kind: 'heading', text: 'If you still have PMTerminal plugins' },
    {
      kind: 'paragraph',
      text: 'Older plugins were often built on PMTerminal. Its support ended on 31 December 2021, and Terminal Plugin Controller (TPC) replaced it. Staying on the old method also means the CPM user keeps more rights than it should have.',
    },
    {
      kind: 'paragraph',
      text: 'The vendor’s guidance for moving is sensible, and we would follow it closely:',
    },
    {
      kind: 'list',
      items: [
        'Back up the CPM bin folder and list every plugin that is affected.',
        'Check that .NET Framework 4.8 is in place.',
        'Run the syntax checker, then test verify, change and reconcile in a development environment.',
        'Move in batches, not all at once.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Go to TPC 15.2.2 or later while you are there. In earlier versions, one target that was slow to answer over SSH could hold up password changes on all the others.',
    },
    { kind: 'heading', text: 'Think about where it will run next' },
    {
      kind: 'paragraph',
      text: 'Many customers will move from the CPM to the cloud Secrets Rotation Service one day. A plugin you wrote is the part most likely to need work, so make that move easier now. Keep server paths and names in settings and not in the script. Avoid anything that depends on one particular server. Note which parts you would have to test again.',
    },
    { kind: 'heading', text: 'Build it to be inherited' },
    {
      kind: 'paragraph',
      text: 'Keep the source in version control. Note which version of the target system it was tested against. Write one page that says what it does, what it expects to see on screen and what to check when it fails. The next person will not have met the person who wrote it.',
    },
    { kind: 'heading', text: 'When it breaks' },
    {
      kind: 'paragraph',
      text: 'Plugins usually fail because the target changed: a new prompt, a new version, a longer login message. Test yours whenever that system is upgraded, before the change reaches production. Ask the owner of that system to put your name on their change list. It is the cheapest monitoring you can buy.',
    },
  ],
  sources: [
    {
      title: 'PMTerminal to TPC migration best practices, Palo Alto Networks',
      url: 'https://live.paloaltonetworks.com/t5/pam-self-hosted-articles/cpm-pmterminal-to-tpc-migration-best-practices/ta-p/1429166',
    },
    {
      title: 'Unix plugin: an example of error codes and checks',
      url: 'https://docs.cyberark.com/plugins-pam-sh/latest/en/pam-sh/pasimp/plugin-unix/',
    },
  ],
};
