import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'If you run self-hosted 15.0 or 14.4, the end of December 2026 matters more than the support dates suggest. Both versions still appear in the vendor’s support table. Neither will get another security fix.',
    },
    {
      kind: 'paragraph',
      text: 'The short answer is to plan for 15.2, on its latest patch. Here is why, and how to get there.',
    },
    { kind: 'heading', text: 'What changed on 9 December' },
    {
      kind: 'paragraph',
      text: 'Palo Alto Networks published a group of security advisories for the self-hosted platform. The one to read first is CVE-2026-0340. It lets somebody who can sign in, with few rights, run code on the Vault server itself. The advisory says no special setup is needed to be affected, and that no workaround is known. The vendor also says it is not aware of anybody using it in an attack.',
    },
    {
      kind: 'paragraph',
      text: 'Do not be misled by the label. The score is medium, but the same page gives it the highest urgency. The server it reaches is the one that holds every password you manage.',
    },
    { kind: 'heading', text: 'There is no fix inside 15.0' },
    {
      kind: 'paragraph',
      text: 'The other supported versions received a patch. Version 15.0 did not. The advisory tells 15.0 customers to move to 15.2. Several of the advisories from that day name different patch numbers, so take the highest one for your version. These are the Vault patches that cover all the Vault advisories we read.',
    },
    {
      kind: 'table',
      caption: 'Vault patch that covers the December advisories',
      head: ['Your version', 'Move to at least'],
      rows: [
        ['15.2', '15.2.6'],
        ['15.0', '15.2.6, because 15.0 has no fix'],
        ['14.6', '14.6.11'],
        ['14.4', 'A supported version. No 14.4 patch is listed'],
        ['14.2', '14.2.13'],
        ['14.0', '14.0.14'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Newer patches may be out by the time you read this. Check the advisory on the day you plan the change.',
    },
    { kind: 'heading', text: 'Two dates, not one' },
    {
      kind: 'paragraph',
      text: 'The vendor’s policy gives every version two dates. Until the end of development, the vendor writes code fixes. Until the end of support, it answers questions and passes on fixes that already exist. People quote the second date. The first one decides whether the next hole gets closed.',
    },
    {
      kind: 'table',
      caption: 'End of development and end of support',
      head: ['Version', 'Fixes stop', 'Support ends'],
      rows: [
        ['14.4', 'December 2025', 'December 2026'],
        ['15.0', 'December 2026', 'December 2027'],
        ['15.2', 'July 2029', 'July 2029'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'So 15.0 has a year of support ahead of it and no more fixes. Paid extended support does not change this. The policy says the development period cannot be extended.',
    },
    { kind: 'heading', text: 'From 14.4 it takes two steps' },
    {
      kind: 'paragraph',
      text: 'Version 15.0 can go directly to the latest patch of 15.2. Version 14.4 cannot. The vendor lists 15.0 as the furthest you can go from 14.4, so you upgrade to 15.0 and then to 15.2.',
    },
    {
      kind: 'paragraph',
      text: 'The risk is stopping halfway. The first step feels like the job is done: the platform is current, users are happy, and the change window is over. But 15.0 is exactly the version with no fix. Book both steps before you start the first one.',
    },
    { kind: 'heading', text: 'Before you book the date' },
    {
      kind: 'list',
      items: [
        'Write down the version and patch of every component, including the recovery Vault.',
        'Choose a target patch from the advisories, not from an old project plan.',
        'If you are on 14.4, get both change windows approved together.',
        'Decide what you will check between the two steps: sign-in, one password change, one recorded session and a failover.',
        'Read what 15.2 no longer supports. Some old keys and connectors stop working.',
        'Until you upgrade, reduce who can sign in to the Vault, and review accounts nobody uses.',
      ],
    },
    { kind: 'heading', text: 'If you are on 14.6 or 14.2' },
    {
      kind: 'paragraph',
      text: 'You do not have to rush to 15.2 for this. Both are long-term versions, and both received patches. The vendor writes fixes for 14.6 until June 2028 and for 14.2 until June 2027. Note one condition in the policy: fixes for a long-term version need every component to be on that same version.',
    },
  ],
  sources: [
    {
      title: 'CVE-2026-0340, code execution in the Digital Vault',
      url: 'https://security.paloaltonetworks.com/CVE-2026-0340',
    },
    {
      title: 'CVE-2026-0336, sensitive information in Vault deployment logs',
      url: 'https://security.paloaltonetworks.com/CVE-2026-0336',
    },
    {
      title: 'CVE-2026-0334, improper authorisation in the Vault’s PKI sign-in',
      url: 'https://security.paloaltonetworks.com/CVE-2026-0334',
    },
    {
      title: 'End of life policy for self-hosted products',
      url: 'https://docs.cyberark.com/end-of-life-policy/latest/en/content/eol-self-hosted-products.htm',
    },
    {
      title: 'Considerations and supported routes before an upgrade',
      url: 'https://docs.cyberark.com/pam-self-hosted/latest/en/content/pas%20inst/considerations-before-upgrading.htm',
    },
  ],
  checked: '25 December 2026',
};
