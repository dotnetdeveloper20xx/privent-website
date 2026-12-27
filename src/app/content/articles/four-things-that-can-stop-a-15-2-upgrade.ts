import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'Version 15.2 clears out a lot of old technology. That is good for security, and hard on platforms that have been upgraded again and again since the early days. The release notes are long. These four points can stop you on the night.',
    },
    { kind: 'heading', text: '1. Old encryption keys' },
    {
      kind: 'paragraph',
      text: 'The Vault no longer accepts RSA keys and certificates of 1,024 bits. The release notes list three places to look: the recovery key, the Vault server certificate, and other products that connect with such a key. After the upgrade, the Vault may fail to start, connections may fail, or recovery may not work.',
    },
    {
      kind: 'paragraph',
      text: 'The recovery key is the one to worry about. It was created when the platform was first installed, it lives in a safe, and nobody looks at it. A platform that began many years ago may still have the short one.',
    },
    {
      kind: 'list',
      items: [
        'Check the size of the recovery key, the server certificate and every integration that uses its own key.',
        'Replace what is too short before the upgrade, as a change of its own.',
        'Then prove that you can recover with the new key. A key you have never used is only a hope.',
      ],
    },
    { kind: 'heading', text: '2. A DNS name that breaks the rules' },
    {
      kind: 'paragraph',
      text: 'Some platforms let components find the Vault through a DNS service record, called an SRV record. Version 15.2 checks that its name follows the standard, including where the underscores go. If it does not, the release notes say your components stop talking to the Vault.',
    },
    {
      kind: 'paragraph',
      text: 'It is easy to miss, because a name that broke the rules has worked perfectly well until now. Ask your network team for the exact record. If you do not use SRV records, write that down and move on.',
    },
    { kind: 'heading', text: '3. Upgrading in the wrong order' },
    {
      kind: 'paragraph',
      text: 'The Vault comes first, then PVWA. The CPM must wait until both are finished. The new CPM does not work with older versions, and running it too early makes password changes fail.',
    },
    {
      kind: 'paragraph',
      text: 'This catches teams that split the work over two weekends, and teams with an eager automatic deployment. If you must stop halfway, stop with the CPM still on its old version.',
    },
    {
      kind: 'paragraph',
      text: 'If you control the Vault remotely, the release notes also ask you to upgrade both parts of that tool, the PAR Agent and the PAR Client. Password files for it have to be created again on each machine.',
    },
    { kind: 'heading', text: '4. Threat Analytics is too old' },
    {
      kind: 'paragraph',
      text: 'PTA cannot go to 15.2 from anything earlier than 14.2, because its database can be upgraded only one major version at a time. Go to 14.2 or later first, then to 15.2.',
    },
    {
      kind: 'paragraph',
      text: 'PTA is often a few versions behind, because it is a Linux server that somebody else looks after. With a recovery pair, upgrade the secondary first. You cannot fail over between the two until both are on the same version.',
    },
    { kind: 'heading', text: 'Check these today' },
    {
      kind: 'table',
      caption: 'Four checks before you book the change',
      head: ['Check', 'Who usually knows', 'If it fails'],
      rows: [
        [
          'Any key or certificate of 1,024 bits',
          'Security, or whoever holds the recovery key',
          'Replace it first',
        ],
        ['The DNS SRV record name', 'Network team', 'Correct it first'],
        ['The order: Vault, PVWA, then CPM', 'Whoever writes the plan', 'Rewrite the plan'],
        ['PTA version 14.2 or later', 'Linux team', 'Add a step'],
      ],
    },
    { kind: 'heading', text: 'Smaller changes worth a look' },
    {
      kind: 'list',
      items: [
        'Unix platforms need a new setting before password changes work.',
        'The Windows plugin that uses WMI has new rules for addresses and reconcile accounts.',
        'The AS400 and mainframe connectors are gone from PSM.',
        'SNMP version 1 monitoring stops. So do SOCKS proxies, and proxies that sign in with NTLM.',
        'The option to connect from PVWA without PSM is deprecated.',
        'Clear out the old PSM component logs before you upgrade. The vendor says it saves time and helps the upgrade finish.',
      ],
    },
    { kind: 'heading', text: 'How to prepare, whatever the version' },
    {
      kind: 'paragraph',
      text: 'A good upgrade is dull. These steps make it so, and they do not change from one version to the next.',
    },
    {
      kind: 'paragraph',
      text: 'Know what you have. List every component, its version, its server and its operating system. Include the parts people forget: the recovery Vault, the second connector server, the backup tool, the custom plugins. The list often shows a problem before the upgrade does.',
    },
    {
      kind: 'paragraph',
      text: 'Prove the backup. Restore it somewhere safe. Confirm that you can find the recovery keys, and that more than one person knows the procedure.',
    },
    {
      kind: 'paragraph',
      text: 'Rehearse. Run the whole upgrade in a test environment with the same plugins and the same integrations. Time each step. The rehearsal is where you learn that the change window is an hour too short.',
    },
    {
      kind: 'paragraph',
      text: 'Use the recovery site. One approach from the user community is to upgrade it first, test it, fail over, upgrade the main site, and then fail back. It takes longer to plan. It also gives users somewhere to go if the main site has a bad evening.',
    },
    {
      kind: 'paragraph',
      text: 'Agree the point of no return. Decide in advance at what time, and for what reason, you will go back. Name the person who makes that call. Nobody decides this well at three in the morning.',
    },
    { kind: 'heading', text: 'Test like a user, not like an installer' },
    {
      kind: 'list',
      items: [
        'Sign in with multi-factor authentication.',
        'Open a recorded session to a server, a database and one awkward application.',
        'Retrieve a password that needs approval.',
        'Verify, change and reconcile one account of each important type.',
        'Check that events still reach your SIEM.',
        'Fail over, and fail back.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Keep the results. They are the evidence your auditor will ask for, and the starting point for the next upgrade.',
    },
  ],
  sources: [
    {
      title: 'Release notes for version 15.2',
      url: 'https://docs.cyberark.com/pam-self-hosted/latest/en/content/release%20notes/rn-whatsnew15-2.htm',
    },
    {
      title: 'Considerations and supported routes before an upgrade',
      url: 'https://docs.cyberark.com/pam-self-hosted/latest/en/content/pas%20inst/considerations-before-upgrading.htm',
    },
    {
      title: 'Community discussion: upgrading recovery components',
      url: 'https://live.paloaltonetworks.com/t5/pam-self-hosted-discussions/dr-components-upgrade/td-p/1423328',
    },
    {
      title: 'Migrate or upgrade the PTA server',
      url: 'https://docs.cyberark.com/pam-self-hosted/latest/en/content/pta/upgrading-pta-server.htm',
    },
  ],
};
