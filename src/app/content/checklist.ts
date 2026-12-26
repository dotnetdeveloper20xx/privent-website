/** One thing to check, and how to tell whether it is right. */
export interface Check {
  readonly title: string;
  readonly text: string;
  /** Applies only when you run the Vault yourself. */
  readonly selfHosted?: true;
}

export interface CheckArea {
  readonly title: string;
  readonly checks: readonly Check[];
}

export const CHECKLIST: readonly CheckArea[] = [
  {
    title: 'Recovery',
    checks: [
      {
        title: 'A backup has been restored, not only taken',
        text: 'Ask for the date of the last restore and who did it.',
        selfHosted: true,
      },
      {
        title: 'The recovery Vault is replicating',
        text: 'Read padr.log on the recovery Vault. The last replication should be recent and free of errors.',
        selfHosted: true,
      },
      {
        title: 'Failover and failback were both tested this year',
        text: 'Failback is the half that people skip.',
        selfHosted: true,
      },
      {
        title: 'Break-glass works without the platform',
        text: 'Assume sign-in, multi-factor and the directory are all down. Can you still reach a domain controller?',
      },
      {
        title: 'The recovery key and Master password can be found',
        text: 'Stored offline, protected, and known to more than one person.',
        selfHosted: true,
      },
    ],
  },
  {
    title: 'Versions',
    checks: [
      {
        title: 'Every component is on one list',
        text: 'Vault, recovery Vault, PVWA, CPM, PSM, PSM for SSH, PTA and every credential provider, with version and server.',
      },
      {
        title: 'Each version is still supported',
        text: 'Compare the list with the vendor’s end of life policy, and note the month each one ends.',
      },
      {
        title: 'The operating systems are supported too',
        text: 'A supported component on an unsupported server is still a finding.',
      },
      {
        title: 'The licence will not surprise you',
        text: 'Know the expiry date, and how many users and accounts are left.',
      },
    ],
  },
  {
    title: 'Password changes',
    checks: [
      {
        title: 'Failures are grouped by cause',
        text: 'Sort failed accounts by platform and error. A few causes usually explain most of them.',
      },
      {
        title: 'Reconcile works on every critical platform',
        text: 'Pick one account for each and run it. Check that the reconcile account is itself being changed.',
      },
      {
        title: 'Every switched-off account has a reason',
        text: 'List accounts with automatic management turned off. Look for an owner and an end date.',
      },
      {
        title: 'You know what one CPM failure stops',
        text: 'Count the accounts that depend on each CPM server.',
      },
      {
        title: 'No plugin still uses PMTerminal',
        text: 'Its support ended in December 2021. Plan the move to TPC.',
      },
    ],
  },
  {
    title: 'Sessions',
    checks: [
      {
        title: 'Nobody can go around PSM',
        text: 'From an administrator’s laptop, try RDP and SSH straight to a protected server. It should fail.',
      },
      {
        title: 'Losing one PSM server is not an outage',
        text: 'Take one out of the load balancer in a change window and watch.',
      },
      {
        title: 'Recordings play back',
        text: 'Open one from last week and one from the start of your retention period.',
      },
      {
        title: 'Remote Desktop licences are valid',
        text: 'A grace period that runs out stops every session on that server.',
      },
    ],
  },
  {
    title: 'Safes and permissions',
    checks: [
      {
        title: 'Every Safe has a named owner',
        text: 'A person who still works here, not a team mailbox.',
      },
      {
        title: 'Few people can retrieve a password',
        text: 'Most administrators only need to use an account, not to see its password.',
      },
      {
        title: 'High-value Safes need approval',
        text: 'Check that the approvers still work here, and that nobody can approve their own request.',
      },
      {
        title: 'Membership comes from directory groups',
        text: 'People added one by one are the ones nobody removes.',
      },
    ],
  },
  {
    title: 'People and sign-in',
    checks: [
      {
        title: 'Everyone uses multi-factor sign-in',
        text: 'Include suppliers and local users. Exceptions hide there.',
      },
      {
        title: 'Leavers and past suppliers are gone',
        text: 'Compare the user list with HR and with current supplier contracts.',
      },
      {
        title: 'Unused users are reviewed',
        text: 'Start with anyone who has not signed in for 90 days.',
      },
      {
        title: 'The built-in Administrator is not in daily use',
        text: 'Signing in with it should raise an alert.',
      },
    ],
  },
  {
    title: 'Coverage',
    checks: [
      {
        title: 'You know what is missing',
        text: 'Compare discovery results with the vault: domain, local, root, database, network and cloud.',
      },
      {
        title: 'Every gap has an owner and a date',
        text: 'Discovered but not onboarded is a decision, not a status.',
      },
      {
        title: 'Service accounts have their dependencies listed',
        text: 'Services, scheduled tasks and scripts that break when the password changes.',
      },
      {
        title: 'Passwords are out of scripts and files',
        text: 'Search configuration files and pipelines for the accounts that matter most.',
      },
    ],
  },
  {
    title: 'Monitoring and evidence',
    checks: [
      {
        title: 'Events reach the SIEM',
        text: 'Retrieve a test password and find that event there.',
      },
      {
        title: 'Somebody hears when a component stops',
        text: 'Stop a test service. Time how long it takes for a person to notice.',
      },
      {
        title: 'The last access review is on file',
        text: 'With its date, its outcome and what was removed.',
      },
      {
        title: 'Runbooks match the version you run',
        text: 'Give one to someone who did not write it, and watch.',
      },
    ],
  },
];

export const CHECK_COUNT = CHECKLIST.reduce((sum, { checks }) => sum + checks.length, 0);

/** The order in which we would put things right. */
export const FIX_ORDER: readonly string[] = [
  'Anything that stops you recovering',
  'Access that should not exist: leavers, past suppliers, no multi-factor',
  'Single points of failure and versions out of support',
  'Failed password changes, grouped by cause',
  'Coverage, one manageable group at a time',
];
