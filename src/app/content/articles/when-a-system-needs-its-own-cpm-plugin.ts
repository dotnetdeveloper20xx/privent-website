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
      text: 'Look for an existing platform before writing anything. Check the vendor marketplace, then ask whether the system can use a directory account instead of its own. The best plugin is the one you did not have to maintain.',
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
    { kind: 'heading', text: 'Build it to be inherited' },
    {
      kind: 'paragraph',
      text: 'Keep the source in version control. Note which version of the target system it was tested against. Write one page that says what it does, what it expects to see on screen and what to check when it fails. The next person will not have met the person who wrote it.',
    },
    { kind: 'heading', text: 'When it breaks' },
    {
      kind: 'paragraph',
      text: 'Plugins usually fail because the target changed: a new prompt, a new version, a longer login message. Test yours whenever that system is upgraded, before the change reaches production.',
    },
  ],
  sources: [
    {
      title: 'PMTerminal to TPC migration best practices, Palo Alto Networks',
      url: 'https://live.paloaltonetworks.com/t5/pam-self-hosted-articles/cpm-pmterminal-to-tpc-migration-best-practices/ta-p/1429166',
    },
  ],
};
