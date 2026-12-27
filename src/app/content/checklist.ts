/** Where a platform runs. Some checks apply only to one of the two. */
export type Platform = 'self-hosted' | 'cloud' | 'both';

/** One thing to check, and how to tell whether it is right. */
export interface Check {
  readonly title: string;
  readonly text: string;
  /** Its place in FIX_ORDER, from 1. */
  readonly rank: number;
  readonly on?: Exclude<Platform, 'both'>;
}

export interface CheckArea {
  readonly title: string;
  /** Not everybody uses this, so it can be left out. */
  readonly optional?: true;
  readonly checks: readonly Check[];
}

export const PLATFORMS: readonly {
  readonly value: Platform;
  readonly label: string;
  readonly text: string;
}[] = [
  { value: 'self-hosted', label: 'Self-hosted', text: 'We run the Vault' },
  { value: 'cloud', label: 'Cloud', text: 'Privilege Cloud' },
  { value: 'both', label: 'Both', text: 'Or moving between them' },
];

export const CHECK_ANSWERS = ['Yes', 'No', 'Not sure'] as const;
export type CheckAnswer = (typeof CHECK_ANSWERS)[number];

export const CHECKLIST: readonly CheckArea[] = [
  {
    title: 'Recovery',
    checks: [
      {
        title: 'A backup has been restored, not only taken',
        text: 'Ask for the date of the last restore and who did it.',
        rank: 1,
        on: 'self-hosted',
      },
      {
        title: 'The recovery Vault is replicating',
        text: 'Read padr.log on the recovery Vault. The last replication should be recent and free of errors.',
        rank: 1,
        on: 'self-hosted',
      },
      {
        title: 'Failover and failback were both tested this year',
        text: 'Failback is the half that people skip.',
        rank: 1,
        on: 'self-hosted',
      },
      {
        title: 'Break-glass works without the platform',
        text: 'Assume sign-in, multi-factor and the directory are all down. Can you still reach a domain controller?',
        rank: 1,
      },
      {
        title: 'The recovery key and Master password can be found',
        text: 'Stored offline, protected, and known to more than one person.',
        rank: 1,
        on: 'self-hosted',
      },
      {
        title: 'There is a plan for when the cloud is out of reach',
        text: 'Who can still sign in, to what, and with which account? Read the plan out loud to someone new.',
        rank: 1,
        on: 'cloud',
      },
    ],
  },
  {
    title: 'Versions and licences',
    checks: [
      {
        title: 'Every component is on one list',
        text: 'Vault, recovery Vault, PVWA, CPM, PSM, PSM for SSH, PTA and every credential provider, with version and server.',
        rank: 3,
      },
      {
        title: 'Each version is still supported',
        text: 'Compare the list with the vendor’s end of life policy, and note the month each one ends.',
        rank: 3,
      },
      {
        title: 'The operating systems are supported too',
        text: 'A supported component on an unsupported server is still a finding.',
        rank: 3,
      },
      {
        title: 'The licence will not surprise you',
        text: 'Know the expiry date, and how many users and accounts are left.',
        rank: 3,
      },
      {
        title: 'No connector still runs Windows Server 2016',
        text: 'The vendor ends support for it as a PSM or CPM host on 12 January 2027.',
        rank: 3,
      },
    ],
  },
  {
    title: 'Connector servers',
    checks: [
      {
        title: 'Every pool has at least two servers',
        text: 'With one there is no spare. Look for pools that lost a server and never got it back.',
        rank: 3,
        on: 'cloud',
      },
      {
        title: 'You know what each server does',
        text: 'PSM, CPM, SIA, directory, agent. Write down what stops if that one server stops.',
        rank: 3,
        on: 'cloud',
      },
      {
        title: 'Firewall rules allow the platform by name',
        text: 'A list of fixed addresses goes out of date. Only outbound rules are needed.',
        rank: 3,
        on: 'cloud',
      },
      {
        title: 'A proxy is not opening the traffic',
        text: 'Some connections fail when a proxy decrypts them. Check for an exception.',
        rank: 3,
        on: 'cloud',
      },
      {
        title: 'Agents and components are up to date',
        text: 'Compare each server in Connector Management with the current version.',
        rank: 3,
        on: 'cloud',
      },
    ],
  },
  {
    title: 'Cloud services',
    checks: [
      {
        title: 'Somebody receives the vendor’s service notices',
        text: 'A person who will act on them, not an old mailbox.',
        rank: 3,
        on: 'cloud',
      },
      {
        title: 'Few people are administrators of the tenant',
        text: 'Each one named, with multi-factor sign-in, and reviewed.',
        rank: 2,
        on: 'cloud',
      },
      {
        title: 'Your SIEM does not rely on Secure Tunnel',
        text: 'New set-ups no longer get it. Ask how your events travel, and what replaces it.',
        rank: 5,
        on: 'cloud',
      },
      {
        title: 'Your region and tenant details are written down',
        text: 'Support asks for them first, usually on a bad day.',
        rank: 5,
        on: 'cloud',
      },
    ],
  },
  {
    title: 'Password changes',
    checks: [
      {
        title: 'Failures are grouped by cause',
        text: 'Sort failed accounts by platform and error. A few causes usually explain most of them.',
        rank: 4,
      },
      {
        title: 'Reconcile works on every critical platform',
        text: 'Pick one account for each and run it. Check that the reconcile account is itself being changed.',
        rank: 4,
      },
      {
        title: 'Every switched-off account has a reason',
        text: 'List accounts with automatic management turned off. Look for an owner and an end date.',
        rank: 4,
      },
      {
        title: 'You know what one CPM failure stops',
        text: 'Count the accounts that depend on each CPM server.',
        rank: 3,
      },
      {
        title: 'Accounts used by applications have a change plan',
        text: 'Know what restarts or reconnects when the password changes, and who is told.',
        rank: 4,
      },
    ],
  },
  {
    title: 'Plugins',
    checks: [
      {
        title: 'No plugin still uses PMTerminal',
        text: 'Its support ended in December 2021. Plan the move to TPC.',
        rank: 4,
      },
      {
        title: 'Every custom plugin has an owner',
        text: 'A person, the source files and a short note on what it does.',
        rank: 4,
      },
      {
        title: 'Plugins are tested after every upgrade',
        text: 'Change, verify and reconcile, on a test account, for each one.',
        rank: 4,
      },
      {
        title: 'Nobody edits a plugin directly on a server',
        text: 'Local edits are lost or forgotten. Keep one copy, and deploy from it.',
        rank: 4,
      },
    ],
  },
  {
    title: 'Sessions',
    checks: [
      {
        title: 'Nobody can go around PSM',
        text: 'From an administrator’s laptop, try RDP and SSH straight to a protected server. It should fail.',
        rank: 2,
      },
      {
        title: 'Losing one PSM server is not an outage',
        text: 'Take one out of the load balancer in a change window and watch.',
        rank: 3,
      },
      {
        title: 'Recordings play back',
        text: 'Open one from last week and one from the start of your retention period.',
        rank: 5,
      },
      {
        title: 'Remote Desktop licences are valid',
        text: 'A grace period that runs out stops every session on that server.',
        rank: 3,
      },
    ],
  },
  {
    title: 'Secure Infrastructure Access (SIA)',
    optional: true,
    checks: [
      {
        title: 'Every pool has at least two SIA connectors',
        text: 'Stop one in a change window. New sessions should still work.',
        rank: 3,
        on: 'cloud',
      },
      {
        title: 'Policies name their targets',
        text: 'Look for policies that allow everything, or everyone.',
        rank: 2,
        on: 'cloud',
      },
      {
        title: 'Sessions have time limits',
        text: 'Check the idle limit and the longest session in each policy.',
        rank: 2,
        on: 'cloud',
      },
      {
        title: 'Vaulted or no standing access is a decision',
        text: 'Know which systems use which, and why.',
        rank: 2,
        on: 'cloud',
      },
    ],
  },
  {
    title: 'Safes and permissions',
    checks: [
      {
        title: 'Every Safe has a named owner',
        text: 'A person who still works here, not a team mailbox.',
        rank: 2,
      },
      {
        title: 'Few people can retrieve a password',
        text: 'Most administrators only need to use an account, not to see its password.',
        rank: 2,
      },
      {
        title: 'High-value Safes need approval',
        text: 'Check that the approvers still work here, and that nobody can approve their own request.',
        rank: 2,
      },
      {
        title: 'Membership comes from directory groups',
        text: 'People added one by one are the ones nobody removes.',
        rank: 2,
      },
      {
        title: 'Nobody can skip an approval by accident',
        text: 'List who may open a Safe without confirmation. It overrides the approval step.',
        rank: 2,
      },
    ],
  },
  {
    title: 'People and sign-in',
    checks: [
      {
        title: 'Everyone uses multi-factor sign-in',
        text: 'Include suppliers and local users. Exceptions hide there.',
        rank: 2,
      },
      {
        title: 'Leavers and past suppliers are gone',
        text: 'Compare the user list with HR and with current supplier contracts.',
        rank: 2,
      },
      {
        title: 'Unused users are reviewed',
        text: 'Start with anyone who has not signed in for 90 days.',
        rank: 2,
      },
      {
        title: 'The built-in Administrator is not in daily use',
        text: 'Signing in with it should raise an alert.',
        rank: 2,
      },
    ],
  },
  {
    title: 'Coverage',
    checks: [
      {
        title: 'You know what is missing',
        text: 'Compare discovery results with the vault: domain, local, root, database, network and cloud.',
        rank: 5,
      },
      {
        title: 'Every gap has an owner and a date',
        text: 'Discovered but not onboarded is a decision, not a status.',
        rank: 5,
      },
      {
        title: 'Service accounts have their dependencies listed',
        text: 'Services, scheduled tasks and scripts that break when the password changes.',
        rank: 5,
      },
    ],
  },
  {
    title: 'Application secrets',
    optional: true,
    checks: [
      {
        title: 'Passwords are out of scripts and files',
        text: 'Search configuration files and pipelines for the accounts that matter most.',
        rank: 5,
      },
      {
        title: 'Each application has its own identity',
        text: 'Shared identities hide who read a secret.',
        rank: 2,
      },
      {
        title: 'An application survives a password change',
        text: 'Change one in a test environment and watch the application, not the vault.',
        rank: 4,
      },
    ],
  },
  {
    title: 'Monitoring and evidence',
    checks: [
      {
        title: 'Events reach the SIEM',
        text: 'Retrieve a test password and find that event there.',
        rank: 5,
      },
      {
        title: 'Somebody hears when a component stops',
        text: 'Stop a test service. Time how long it takes for a person to notice.',
        rank: 3,
      },
      {
        title: 'The last access review is on file',
        text: 'With its date, its outcome and what was removed.',
        rank: 5,
      },
      {
        title: 'Approvals can be shown',
        text: 'Pick one approved request from last month. Find who asked, who approved and why.',
        rank: 5,
      },
      {
        title: 'Recordings are kept as long as you promised',
        text: 'Compare the retention setting with your policy.',
        rank: 5,
      },
      {
        title: 'Runbooks match the version you run',
        text: 'Give one to someone who did not write it, and watch.',
        rank: 5,
      },
    ],
  },
];

/** The order in which we would put things right. */
export const FIX_ORDER: readonly string[] = [
  'Being able to recover',
  'Access that should not exist',
  'Single points of failure and old versions',
  'Password changes',
  'Coverage and evidence',
];

/** The areas and checks that apply to a platform. */
export function checklistFor(platform: Platform): CheckArea[] {
  return CHECKLIST.map((area) => ({
    ...area,
    checks: area.checks.filter(({ on }) => platform === 'both' || !on || on === platform),
  })).filter(({ checks }) => checks.length > 0);
}
