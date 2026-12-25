export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly photo: string;
  /** A short introduction for the team page. */
  readonly intro: string;
  /** A made-up person that holds a place until the real details arrive. Shown with a label. */
  readonly sample?: true;
}

export const TEAM: readonly TeamMember[] = [
  {
    name: 'Aamir Khan',
    role: 'Founder, CyberArk Guardian',
    photo: 'images/team-aamir-khan.webp',
    intro:
      'Aamir founded PRiVENT and leads its technical direction. Bring Aamir the big questions: whether a design will hold up, what to fix first, and how to get a difficult platform back on track.',
  },
  {
    name: 'Sudipta Chakraborty',
    role: 'Security Project and Program Manager',
    photo: 'images/team-sudipta-chakraborty.webp',
    intro:
      'Sudipta keeps security projects moving. Scope, approvals, change windows and reporting all run through Sudipta, so you always know what is happening and what comes next.',
  },
  {
    name: 'Mustajab Nasir',
    role: 'PAM Engineer',
    photo: 'images/team-mustajab-nasir.webp',
    intro:
      'Mustajab works hands-on with the platform: configuring components, onboarding accounts and finding out why a rotation or a session fails when it should not.',
  },
  {
    name: 'Daniel Hartley',
    role: 'Integration Developer',
    photo: 'images/team-sample-1.webp',
    intro:
      'Daniel builds the custom CPM plugins and PSM connections that bring unusual applications and devices under control.',
    sample: true,
  },
  {
    name: 'Priya Raman',
    role: 'Identity Security Consultant',
    photo: 'images/team-sample-2.webp',
    intro:
      'Priya reviews how people really use the platform, then turns audit findings and policy into steps a busy team can follow.',
    sample: true,
  },
  {
    name: 'Leo Marchetti',
    role: 'Platform Support Engineer',
    photo: 'images/team-sample-3.webp',
    intro:
      'Leo looks after live platforms: health checks, upgrades and the quiet maintenance that prevents a bad morning.',
    sample: true,
  },
];

export interface Certification {
  readonly name: string;
  readonly image: string;
  /** What the holder knows, in words a client can use. */
  readonly covers: string;
}

export const CERTIFICATIONS: readonly Certification[] = [
  {
    name: 'CyberArk Guardian',
    image: 'images/badge-guardian.webp',
    covers: 'Architecture and strategy for privileged access across a whole organisation.',
  },
  {
    name: 'CDE PAM',
    image: 'images/badge-pam.webp',
    covers: 'Deploying and configuring self-hosted Privileged Access Manager.',
  },
  {
    name: 'CDE CPC',
    image: 'images/badge-cpc.webp',
    covers: 'Deploying and configuring Privilege Cloud, the SaaS version.',
  },
  {
    name: 'CDE EPM',
    image: 'images/badge-epm.webp',
    covers: 'Endpoint Privilege Manager: removing local administrator rights.',
  },
  {
    name: 'CDE Access',
    image: 'images/badge-access.webp',
    covers: 'Sign-on, multi-factor authentication and access for the workforce.',
  },
  {
    name: 'CDE Cert SaaS',
    image: 'images/badge-saas.webp',
    covers: 'Security for certificates and the machines that rely on them.',
  },
];
