import { HANDOVER_PACK } from './home';
import { WayToWork, WAYS_TO_WORK } from './how-we-work';
import { Point } from './point';
import { CLIENT_GROUPS } from './work';

/** The part of a service page that is particular to that service. */
export type Exhibit = {
  /** Name of its tab. */
  readonly label: string;
  readonly title: string;
  readonly lead: string;
} & (
  | { readonly kind: 'findings' | 'versions' }
  | { readonly kind: 'rows' | 'cards'; readonly points: readonly Point[] }
  | {
      readonly kind: 'lists';
      readonly lists: readonly { readonly title?: string; readonly items: readonly string[] }[];
    }
  | {
      readonly kind: 'ways';
      readonly ways: readonly WayToWork[];
    }
);

export interface ServiceDetail {
  /** First words on the page, under its name. */
  readonly opening: string;
  /** What a client says when they need this. */
  readonly problem: string;
  /** What we do, in the order we do it. */
  readonly steps: readonly Point[];
  readonly receive: readonly string[];
  readonly need: readonly string[];
  readonly exhibit: Exhibit;
  readonly questions: readonly Point[];
  /** Something to use straight away, offered beside the main button. */
  readonly takeaway?: { readonly label: string; readonly path: string; readonly fragment?: string };
}

const [, runItWithYou, backUpYourTeam] = WAYS_TO_WORK;

export const SERVICE_DETAILS: Readonly<Record<string, ServiceDetail>> = {
  'cyberark-health-check': {
    opening:
      'We review your vault, password changes, sessions, permissions and recovery, then give you a ranked list of what to fix.',
    takeaway: { label: 'Get the checklist', path: '/cyberark-health-check-checklist' },
    problem: 'It is running, but nobody could tell you how well.',
    steps: [
      {
        title: 'Versions and recovery',
        text: 'What you run, how long it stays supported, and whether the vault can really be restored.',
      },
      {
        title: 'Password changes and sessions',
        text: 'Which accounts fail to change, verify or reconcile, and which sessions end in an error. We look for the cause behind each group of failures.',
      },
      {
        title: 'Safes and permissions',
        text: 'Who can retrieve what, which Safes have no owner, and which were opened “for now” and never closed.',
      },
      {
        title: 'Coverage',
        text: 'How many privileged accounts are in the vault, compared with how many should be.',
      },
      {
        title: 'Audit evidence',
        text: 'Whether you could show, today, who had access and who approved it.',
      },
    ],
    receive: [
      'A written report on where you stand',
      'Findings ranked by risk, not by component',
      'What to fix first, and what can wait',
    ],
    need: [
      'Someone who runs the platform day to day',
      'Someone responsible for security or audit',
      'Your last audit findings, if you have them',
    ],
    exhibit: {
      kind: 'findings',
      label: 'See a finding',
      title: 'What a finding looks like',
      lead: 'Each one says how serious it is, what to do and by when.',
    },
    questions: [
      {
        title: 'Do you change anything during the check?',
        text: 'No. A health check looks and reports. For Privilege Cloud we use Client Check, our own read-only tool, which never changes a setting or retrieves a password.',
      },
      {
        title: 'What happens afterwards?',
        text: 'You decide. Your team can work through the list alone, or we can fix the findings with you.',
      },
    ],
  },

  'cyberark-upgrades': {
    opening:
      'We rehearse your self-hosted upgrade, test the way back, then run it in your change window.',
    takeaway: {
      label: 'Check your version',
      path: '/services/cyberark-upgrades',
      fragment: 'exhibit',
    },
    problem: 'We are several versions behind and afraid to touch it.',
    steps: [
      {
        title: 'List what you have',
        text: 'Every component, version, server and operating system, including the recovery vault, the second connector server and the custom plugins.',
      },
      {
        title: 'Confirm the route',
        text: 'The supported path and the order of components for your exact versions. Some upgrades need a step in between.',
      },
      {
        title: 'Prove the backup',
        text: 'We restore it somewhere safe and confirm that more than one person can find the recovery keys.',
      },
      {
        title: 'Rehearse and time it',
        text: 'The whole upgrade in a test environment, with your own plugins and integrations, so the change window is based on a real run.',
      },
      {
        title: 'Upgrade, then test like a user',
        text: 'Sign-in, sessions, password changes, SIEM events and failover are checked before we call it finished.',
      },
    ],
    receive: [
      'An upgrade plan with a tested way back',
      'A record of the rehearsal and of every test',
      'Updated runbooks for the new version',
    ],
    need: [
      'A test environment, or agreement to build one',
      'A change window, and the person who can call it off',
      'Owners for the systems that depend on the platform',
    ],
    exhibit: {
      kind: 'versions',
      label: 'Version dates',
      title: 'Which versions lose support next',
      lead: 'Self-hosted versions, the month their security fixes stop and the month their standard support ends. Paid support does not bring new fixes. Dates can change, so check the vendor’s policy before you commit to a plan.',
    },
    questions: [
      {
        title: 'Can we go straight from 12.6 to the newest version?',
        text: 'It depends on your exact versions and operating systems, so confirming the route is one of the first things we do.',
      },
      {
        title: 'Will users notice?',
        text: 'They should notice as little as possible. One approach is to upgrade the recovery site first and move users to it while the main site is upgraded.',
      },
      {
        title: 'Should we upgrade, or move to Privilege Cloud?',
        text: 'If the move is still some way off, a vault that is losing support may not be able to wait for it. We help you compare both before you spend money on either.',
      },
    ],
  },

  'privilege-cloud-migration': {
    opening:
      'We move you from self-hosted to Privilege Cloud in groups. Before setting a date, we agree what the vendor takes over and what stays with you.',
    problem: 'We have been told to move to SaaS. What will stop working?',
    steps: [
      {
        title: 'Find what touches the vault',
        text: 'Scripts, reports, integrations and custom plugins, with an owner for each one.',
      },
      {
        title: 'Decide what to leave behind',
        text: 'Old Safes, unused accounts and plugins nobody can explain are cheaper to retire than to migrate.',
      },
      {
        title: 'Prepare the new platform',
        text: 'Connector servers, firewall routes, sign-in, directory and SIEM connections.',
      },
      {
        title: 'Move in groups',
        text: 'Each group is tested and has its own way back before the next one starts.',
      },
      {
        title: 'Switch the old platform off',
        text: 'Only when the evidence says that nothing depends on it.',
      },
    ],
    receive: [
      'A list of what moves, what changes and what is retired',
      'Test records for every group',
      'A new break-glass procedure, written and tested',
    ],
    need: [
      'Owners for the scripts and integrations in use today',
      'Network and directory teams for the connector servers',
      'A decision on which systems move first',
    ],
    exhibit: {
      kind: 'lists',
      label: 'What changes',
      title: 'What changes hands, and what does not',
      lead: 'These three lists settle most of the arguments before a date is agreed.',
      lists: [
        {
          title: 'The vendor takes over',
          items: ['Running the vault', 'Upgrading the vault', 'Running the web portal'],
        },
        {
          title: 'It stays with you',
          items: [
            'Connector servers: patching, security and firewall routes',
            'Which systems are onboarded, and who may use them',
            'Reconcile accounts',
          ],
        },
        {
          title: 'It needs a new answer',
          items: [
            'Reports and scripts built on PACLI or Export Vault Data',
            'REST API sign-in and some calls',
            'Permissions set on single objects',
            'Break-glass access through the Master user',
          ],
        },
      ],
    },
    questions: [
      {
        title: 'What happens to our custom plugins?',
        text: 'Each one is tested on the new version before the accounts that depend on it move. Those nobody uses are retired.',
      },
      {
        title: 'How long do both platforms run side by side?',
        text: 'Until the last group has moved and been proven. How long that takes depends on how many integrations you have.',
      },
    ],
  },

  'cyberark-implementation': {
    opening:
      'We design, build and test Idira (CyberArk) with your team, then hand over the design, test records and runbooks.',
    problem: 'We need this designed and built properly, the first time.',
    steps: [
      {
        title: 'Design',
        text: 'A documented design for self-hosted, SaaS or a mix, with high availability, recovery, Safes, roles and approvals agreed before anything is built.',
      },
      {
        title: 'Secure build',
        text: 'Built from secure configuration baselines, not from default settings.',
      },
      {
        title: 'Connect it',
        text: 'To your SIEM, SOAR, ITSM and IAM tools, so requests, alerts and approvals follow the routes your teams already use.',
      },
      {
        title: 'Onboard in waves',
        text: 'Domain and cloud administrators first, then shared accounts, then the service accounts that need a conversation.',
      },
      {
        title: 'Test, then hand over',
        text: 'Formal testing before go-live, and working sessions so that your administrators run it with us before they run it alone.',
      },
    ],
    receive: [
      'A platform your own team can run',
      'Connections to your security and service tools',
      'The first waves of accounts under control',
    ],
    need: [
      'The administrators who will live with it',
      'Security, network and directory contacts',
      'Someone who can approve the design',
    ],
    exhibit: {
      kind: 'cards',
      label: 'What stays with you',
      title: 'What stays with you',
      lead: 'The documents matter as much as the build. They are what your team will use.',
      points: HANDOVER_PACK,
    },
    questions: [
      {
        title: 'Can you rescue a stalled project?',
        text: 'Yes. We start with what has already been built, write down how it was put together and agree what to keep.',
      },
      {
        title: 'Which accounts should go in first?',
        text: 'The ones that would hurt most in the wrong hands. There are few of them and their owners are easy to find.',
      },
    ],
  },

  'cpm-plugins-psm-connectors': {
    opening:
      'We write and test CPM plugins and PSM connectors for systems the standard ones do not support.',
    problem: 'Nothing standard connects to this system, so its password never changes.',
    steps: [
      {
        title: 'Check that you need one',
        text: 'We look in the vendor marketplace, and ask whether the system could use a directory account instead. The best plugin is the one you never have to maintain.',
      },
      {
        title: 'Build it',
        text: 'CPM plugins for credentials. PSM connectors so that sessions to web and specialist applications are isolated and recorded like any other.',
      },
      {
        title: 'Test it against the real thing',
        text: 'The same version of the target system, in a development environment, before production.',
      },
      {
        title: 'Move old PMTerminal plugins to TPC',
        text: 'Support for PMTerminal ended in December 2021. We back up, test and move the plugins in batches.',
      },
      {
        title: 'Make it easy to inherit',
        text: 'One page on what it does, what it expects to see and what to check when it fails.',
      },
    ],
    receive: [
      'A working plugin or connector',
      'Test records for the version it was built against',
      'Documents that let your team own it',
    ],
    need: [
      'A test copy of the target system, with an account on it',
      'Someone who knows how that system signs people in',
      'Warning before the system is upgraded',
    ],
    exhibit: {
      kind: 'cards',
      label: 'What a plugin must do',
      title: 'Three things every plugin must do',
      lead: 'Changing the password is only a third of the job. We test all three.',
      points: [
        {
          title: 'Verify',
          text: 'Confirm that the stored password still works.',
          icon: 'verified_user',
        },
        {
          title: 'Change',
          text: 'Set a new password and prove that it took effect.',
          icon: 'autorenew',
        },
        {
          title: 'Reconcile',
          text: 'Repair the account when the two no longer match. Skip this and every mismatch becomes a phone call at night.',
          icon: 'construction',
        },
      ],
    },
    questions: [
      {
        title: 'What happens when the target system changes?',
        text: 'That is when plugins usually fail: a new prompt, a new version, a longer login message. The test records let you check the plugin before the change reaches production.',
      },
      {
        title: 'Can you take over plugins somebody else wrote?',
        text: 'Yes. We work out what each one does, write it down and tell you which are worth keeping.',
      },
    ],
  },

  'cyberark-managed-service': {
    opening:
      'We run Idira (CyberArk) for you day to day, or take on the hard problems your own team passes to us.',
    problem: 'We want experienced hands beside our team.',
    steps: [
      {
        title: 'Learn your platform',
        text: 'We begin with how it was built, how people use it and what is already failing.',
      },
      {
        title: 'Agree who does what',
        text: 'You keep policy, priorities and approvals. We work within the rules you set.',
      },
      {
        title: 'Run it, or stand behind your team',
        text: 'Administration and account onboarding, or specialist help when an issue needs deeper knowledge of the platform.',
      },
      {
        title: 'Look for trouble early',
        text: 'Regular health checks, so that problems are found by us and not by your users.',
      },
      {
        title: 'Report in plain terms',
        text: 'What was done, what is at risk and the evidence an auditor will ask for.',
      },
    ],
    receive: [
      'Audit-ready reports and evidence',
      'Runbooks that stay up to date',
      'Training for your administrators, if you want it',
    ],
    need: [
      'A named owner for decisions and approvals',
      'Access for our engineers, through your own controls',
      'Your change process, so that we can follow it',
    ],
    exhibit: {
      kind: 'ways',
      label: 'Two ways to do it',
      title: 'Two ways to do it',
      lead: 'Start with either, and change when your team does.',
      ways: [runItWithYou, backUpYourTeam],
    },
    questions: [
      {
        title: 'How do you decide what is urgent?',
        text: 'We use four levels, from critical to low, and each has a first action. You can see them on our How we work page.',
      },
      {
        title: 'Can we take it back?',
        text: 'Yes, whenever you choose, with the runbooks. Staying with us should be a choice.',
      },
    ],
  },

  'cyberark-audit-remediation': {
    opening:
      'Send us the finding. We agree a fix, carry it out with you and collect the evidence your auditor needs.',
    problem: 'The audit report is in, and privileged access is on it.',
    steps: [
      {
        title: 'Read the finding properly',
        text: 'What the auditor asked for, what they saw, and what would satisfy them. These are not always the same.',
      },
      {
        title: 'Separate the quick from the slow',
        text: 'A leaver who still has access can be fixed today. A redesign of Safe permissions needs a plan.',
      },
      {
        title: 'Fix it with your team',
        text: 'Through your own change process, so that the fix does not become the next finding.',
      },
      {
        title: 'Collect the evidence as we go',
        text: 'Who approved each change, what was tested and what the result was.',
      },
      {
        title: 'Stop it coming back',
        text: 'An owner, a review date and a written step for each control.',
      },
    ],
    receive: [
      'A plan for each finding, with an owner',
      'The fix, tested and approved',
      'An evidence pack for your auditor',
    ],
    need: [
      'The audit report, or the part about privileged access',
      'The date you have promised to close it by',
      'Someone who can approve changes',
    ],
    exhibit: {
      kind: 'rows',
      label: 'What auditors ask',
      title: 'What auditors ask, and what to have ready',
      lead: 'ISO 27001 and DORA put it in different words. Underneath, the questions are much the same.',
      points: [
        {
          title: 'Who has privileged access, and why?',
          text: 'A current list of accounts, with an owner and a reason for each right.',
        },
        {
          title: 'When did you last review it?',
          text: 'The date and outcome of the last review. DORA asks for one every year, and every six months for critical systems.',
        },
        {
          title: 'Is access given only when needed?',
          text: 'Records of who approved access, and when it ended.',
        },
        {
          title: 'How do administrators prove who they are?',
          text: 'Strong authentication for privileged access, and separate accounts for administrative work.',
        },
        {
          title: 'Could you recover?',
          text: 'The result of your last recovery test.',
        },
      ],
    },
    questions: [
      {
        title: 'We do not have a finding yet, only an audit date. Is it too early?',
        text: 'No, it is the best time. We go through the same questions with you before the auditor does.',
      },
      {
        title: 'Is this legal advice?',
        text: 'No. We fix the platform and prepare the evidence. Your compliance team decides which rules apply to you.',
      },
    ],
  },

  'cyberark-for-banks': {
    opening:
      'We have worked on privileged access for eight banks and market operators, including LSEG, Nationwide, MUFG and Mizuho.',
    problem: 'Every change needs approval, evidence and a way back.',
    steps: [
      {
        title: 'Change windows',
        text: 'Work is rehearsed and timed first, so that it fits the window you have. The point of no return is agreed before we start.',
      },
      {
        title: 'Regulators and auditors',
        text: 'Designs, approvals and test results are kept as we go, so the evidence already exists when somebody asks.',
      },
      {
        title: 'Supplier access',
        text: 'Outside engineers connect through recorded sessions, only when they need to, and lose access when the work ends.',
      },
      {
        title: 'Recovery',
        text: 'How people reach critical systems when the vault is down is written, tested and known to more than one person.',
      },
      {
        title: 'Old and unusual systems',
        text: 'The trading application or appliance with no standard connector gets its own plugin, and leaves the exception list.',
      },
    ],
    receive: [
      'An approved design, with checkpoints',
      'Test records and a tested way back',
      'Evidence you can give to your auditor',
    ],
    need: [
      'Your change calendar, with its freeze periods',
      'Contacts in security, risk and operations',
      'Open audit findings on privileged access',
    ],
    exhibit: {
      kind: 'lists',
      label: 'Who we have worked with',
      title: 'Banks and market operators we have worked with',
      lead: 'Banks, a building society and a stock exchange group, in the UK and abroad.',
      lists: [
        {
          items: CLIENT_GROUPS[0].clients.map(({ name, detail }) =>
            detail ? `${name}, ${detail}` : name,
          ),
        },
      ],
    },
    questions: [
      {
        title: 'What does DORA ask of privileged access?',
        text: 'Among other things: access given only when it is needed, strong authentication, and a review at least once a year, or every six months for systems that support critical functions.',
      },
      {
        title: 'Who would work on our platform?',
        text: 'The certified engineers who scope the work are the ones who deliver it. You can meet them on our Team page.',
      },
    ],
  },
};
