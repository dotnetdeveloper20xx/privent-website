export interface TeamMember {
  readonly name: string;
  /** Left out until we have it. */
  readonly role?: string;
  readonly photo: string;
  /** A short introduction for the team page. Left out until we have it. */
  readonly intro?: string;
  /** A made-up person that holds a place until the real details arrive. Shown with a label. */
  readonly sample?: true;
}

/** In the order they are shown. */
export const TEAM: readonly TeamMember[] = [
  {
    name: 'Aamir Khan',
    role: 'Founder, CyberArk Guardian',
    photo: 'images/team-aamir-khan.webp',
    intro:
      'Aamir Khan founded PRiVENT and leads its technical direction. Bring Aamir Khan the big questions: whether a design will hold up, what to fix first, and how to get a difficult platform back on track.',
  },
  {
    name: 'Afzal Ahmed',
    photo: 'images/team-afzal-ahmed.webp',
  },
  {
    name: 'Mustajab Nasir',
    role: 'PAM Engineer',
    photo: 'images/team-mustajab-nasir.webp',
    intro:
      'Mustajab works hands-on with the platform: configuring components, onboarding accounts and finding out why a rotation or a session fails when it should not.',
  },
  {
    name: 'Aamir Shahzad',
    photo: 'images/team-aamir-shahzad.webp',
  },
  {
    name: 'Abdur Rehman',
    photo: 'images/team-abdur-rehman.webp',
  },
  {
    name: 'Sudipta Chakraborty',
    role: 'Security Project and Program Manager',
    photo: 'images/team-sudipta-chakraborty.webp',
    intro:
      'Sudipta keeps security projects moving. Scope, approvals, change windows and reporting all run through Sudipta, so you always know what is happening and what comes next.',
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
