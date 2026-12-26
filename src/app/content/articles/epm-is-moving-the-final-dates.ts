import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Endpoint Privilege Manager is moving from its own console into the shared Idira platform. The vendor has moved the deadlines more than once, and now says there will be no further extension.',
    },
    {
      kind: 'paragraph',
      text: 'There are two jobs: bring your console into the shared platform, and activate endpoint groups for each of your sets. Finish them after your date and the vendor warns of disruption, with limited support.',
    },
    { kind: 'heading', text: 'Find your date' },
    {
      kind: 'table',
      caption: 'Deadlines by region',
      head: ['Region', 'Old pages removed and old console limited'],
      rows: [
        ['Switzerland, Brazil, Israel, Canada', '1 February 2027'],
        ['United Kingdom, Italy, Australia, India, Japan', '15 February 2027'],
        ['United States, Germany, Singapore', '1 March 2027'],
        ['Everywhere', '1 May 2027: the old console closes'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'The region is where your tenant is hosted, which may not be where your office is. Check it before you pick a row.',
    },
    { kind: 'heading', text: 'What stops on your date' },
    {
      kind: 'list',
      items: [
        'The My Computers page and the page for upgrading or removing agents',
        'The older interfaces for computers, and the reports that go with them',
        'Managing sets from the old console. It opens only the administration area',
        'Contact with agents older than version 25.12',
      ],
    },
    { kind: 'heading', text: 'The agents are the real work' },
    {
      kind: 'paragraph',
      text: 'Look at that last point again. An agent that loses contact will not catch up later. The vendor’s guide says you must uninstall it and install it again to reconnect it. On a few test laptops that is a nuisance. On two thousand it is a project.',
    },
    {
      kind: 'paragraph',
      text: 'So the order matters: bring the agents up to date first, and activate afterwards.',
    },
    {
      kind: 'list',
      items: [
        'Filter your endpoints for agents older than 25.12. The guide says to check the upgrade page too, because some old agents appear only there.',
        'Upgrade them while the old console can still reach them.',
        'Look for the machines that are rarely switched on: spare laptops, seasonal staff, meeting rooms.',
        'Check your outbound firewall rules. The new service uses new addresses.',
      ],
    },
    { kind: 'heading', text: 'Activation cannot be undone' },
    {
      kind: 'paragraph',
      text: 'You activate each set separately, and it is permanent. The console no longer checks how old your agents are, and lets you go ahead even when some will be lost, so do not take an enabled button as a sign that you are ready. Start with a test set, as the guide advises.',
    },
    {
      kind: 'paragraph',
      text: 'Two things behave differently afterwards. Deleting an endpoint becomes final, and that machine needs a new installation to come back. Licences are counted from the agents active in the last seven days.',
    },
    { kind: 'heading', text: 'Two operating systems to check as well' },
    {
      kind: 'paragraph',
      text: 'Agent support is narrowing at the same time. The last agent for 32-bit Windows is version 26.10. Support for macOS Sonoma ends with version 26.12. If you have either, decide now whether those machines are replaced or keep an older agent.',
    },
    { kind: 'heading', text: 'Do not forget the scripts' },
    {
      kind: 'paragraph',
      text: 'If a script, a dashboard or a service desk tool reads from the old computer interfaces, it stops on your date. The same goes for groups loaded from a CSV file. Sign-in for scripts also changes with the move. Search for them now, while you can still compare old and new results side by side.',
    },
    { kind: 'heading', text: 'A four-week plan' },
    {
      kind: 'list',
      items: [
        'Week 1: confirm your region, list your sets, count old agents.',
        'Week 2: upgrade agents, open the firewall, find the scripts.',
        'Week 3: complete the onboarding, and activate one test set.',
        'Week 4: activate the rest, smallest first.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Start with the agents, whatever your date is. Everything else can be done in an afternoon.',
    },
  ],
  sources: [
    { title: 'What’s new in Idira', url: 'https://docs.cyberark.com/whats-new/latest/en/' },
    {
      title: 'Enhanced endpoint management support',
      url: 'https://docs.cyberark.com/epm/latest/en/content/admin/endpoints-mgmnt-support.htm',
    },
    {
      title: 'Get started with onboarding',
      url: 'https://docs.cyberark.com/epm/latest/en/content/admin/onboard-epm-to-ispss.htm',
    },
  ],
};
