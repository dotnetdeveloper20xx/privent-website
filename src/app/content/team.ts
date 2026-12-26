const PAM_SAAS_ENGINEER = 'Palo Alto Networks Certified Privileged Access Manager SaaS Engineer';

export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly photo: string;
  /** A short introduction, on the back of the photo. */
  readonly intro: string;
  /** Certificates and degrees that PRiVENT has confirmed, under the introduction. */
  readonly qualifications?: readonly string[];
  /** A made-up person that holds a place until the real details arrive. Shown with a label. */
  readonly sample?: true;
}

/**
 * In the order they are shown. Titles and introductions stay general, and claim no years, clients or
 * certificates, until each person has given their own.
 */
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
    role: 'PAM SaaS Engineer and plugin developer',
    photo: 'images/team-afzal-ahmed.webp',
    intro:
      'Afzal builds what the standard platform does not cover: custom PSM connectors and CPM plugins, including for a large European bank. With more than 15 years of software development, Afzal also connects applications and pipelines to Secrets Manager, so that passwords stay out of the code.',
    qualifications: [PAM_SAAS_ENGINEER, 'Bachelor’s degree in Computer Science'],
  },
  {
    name: 'Mustajab Nasir',
    role: 'PAM Engineer',
    photo: 'images/team-mustajab-nasir.webp',
    intro:
      'Mustajab works hands-on with the platform: configuring components, onboarding accounts and finding out why a rotation or a session fails when it should not.',
    qualifications: [PAM_SAAS_ENGINEER],
  },
  {
    name: 'Aamir Shahzad',
    role: 'PAM Consultant',
    photo: 'images/team-aamir-shahzad.webp',
    intro:
      'Aamir Shahzad works on how privileged access fits the rest of the business: who needs it, who approves it, and how to make the safe way the easy way.',
    qualifications: [PAM_SAAS_ENGINEER],
  },
  {
    name: 'Abdur Rehman',
    role: 'PAM Engineer',
    photo: 'images/team-abdur-rehman.webp',
    intro:
      'Abdur works on the everyday running of the platform: keeping accounts under management, following up what failed, and writing things down so the next person can do them.',
    qualifications: [PAM_SAAS_ENGINEER],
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
  /** The badge of the vendor. Without one, a plain mark is shown. */
  readonly image?: string;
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
  {
    name: 'Palo Alto Networks PAM SaaS Engineer',
    covers: 'Privileged Access Manager SaaS, certified by the company that now owns CyberArk.',
  },
];
