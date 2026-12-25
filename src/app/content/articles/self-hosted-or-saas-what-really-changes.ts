import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'The case for moving privileged access to SaaS is easy to make. Somebody else upgrades the vault. What gets less attention is the list of things that do not come with you, and the list of things that are still yours to run.',
    },
    { kind: 'paragraph', text: 'We would settle both lists before agreeing a date.' },
    { kind: 'heading', text: 'What you no longer have to do' },
    {
      kind: 'paragraph',
      text: 'In the SaaS version the vendor runs and upgrades the vault and the web portal. Reports are gathered in one place and threat detection is built in. For a team that dreads vault upgrades, that is a real gain.',
    },
    { kind: 'heading', text: 'What is still yours' },
    {
      kind: 'paragraph',
      text: 'The connector servers stay on your side. You install them, patch them, secure them, open the firewall routes and buy the Remote Desktop licences for sessions. Connections to your directory, load balancer and SIEM are yours as well.',
    },
    {
      kind: 'paragraph',
      text: 'So is the most valuable part: which systems are onboarded, who may use them, and the reconcile accounts that repair a password when it goes wrong. No vendor can decide those for you.',
    },
    { kind: 'heading', text: 'What stops working' },
    {
      kind: 'paragraph',
      text: 'This is where plans slip. According to the vendor’s own comparison, these need attention:',
    },
    {
      kind: 'list',
      items: [
        'PACLI and Export Vault Data are not available, so any script or report built on them needs a new home.',
        'The REST API is not identical. Signing in works differently, and some calls and required fields have changed.',
        'Object-level access control and On-Demand Privileges Manager are not carried over.',
        'Access to the Master user is not available in the same way, so your break-glass procedure has to be rewritten and tested.',
        'Users, single sign-on and automatic provisioning are set up again through the platform’s own identity service.',
      ],
    },
    { kind: 'heading', text: 'Four questions to answer first' },
    {
      kind: 'list',
      items: [
        'Which scripts, reports and integrations touch the vault today, and who owns each one?',
        'Which Safes rely on permissions set on single objects?',
        'Which custom plugins and connections do you have, and have they been tested on the new version?',
        'If the service or your link to it is unavailable, how do you reach your most critical systems?',
      ],
    },
    { kind: 'heading', text: 'Our advice' },
    {
      kind: 'paragraph',
      text: 'Treat the move as a chance to leave things behind. Old Safes, unused accounts and plugins nobody can explain are cheaper to retire than to migrate. Then move in groups, with a clear way back for each one, and keep the old platform until the evidence says you can switch it off.',
    },
  ],
  sources: [
    {
      title: 'Differences between PAM self-hosted and SaaS, Palo Alto Networks',
      url: 'https://live.paloaltonetworks.com/t5/pam-saas-articles/differences-in-solution-approaches-between-pam-self-hosted-and/ta-p/1427196',
    },
    {
      title: 'Understanding the Privilege Cloud shared responsibility model, Palo Alto Networks',
      url: 'https://live.paloaltonetworks.com/t5/idira-success-blogs/understanding-the-idira-privilege-cloud-shared-responsibility/ba-p/1430332',
    },
  ],
};
