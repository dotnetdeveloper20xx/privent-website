export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly photo: string;
  /** Paragraphs for the team page. */
  readonly bio: readonly string[];
}

export const TEAM: readonly TeamMember[] = [
  {
    name: 'Aamir Khan',
    role: 'Founder, CyberArk Guardian',
    photo: 'images/team-aamir-khan.webp',
    bio: [
      '[[Years with CyberArk]] [[Certifications held]]',
      '[[Two sentences on the projects Aamir has led]]',
    ],
  },
  {
    name: 'Sudipta Chakraborty',
    role: 'Security Project and Program Manager',
    photo: 'images/team-sudipta-chakraborty.webp',
    bio: [
      '[[Years with CyberArk]] [[Certifications held]]',
      '[[Two sentences on the projects Sudipta has led]]',
    ],
  },
  {
    name: 'Mustajab Nasir',
    role: 'PAM Engineer',
    photo: 'images/team-mustajab-nasir.webp',
    bio: [
      '[[Years with CyberArk]] [[Certifications held]]',
      '[[Two sentences on the projects Mustajab has led]]',
    ],
  },
];

export const BADGES: readonly { readonly name: string; readonly image: string }[] = [
  { name: 'CyberArk Guardian', image: 'images/badge-guardian.webp' },
  { name: 'CDE PAM', image: 'images/badge-pam.webp' },
  { name: 'CDE CPC', image: 'images/badge-cpc.webp' },
  { name: 'CDE CERT SAAS', image: 'images/badge-saas.webp' },
  { name: 'CDE EPM', image: 'images/badge-epm.webp' },
  { name: 'CDE ACCESS', image: 'images/badge-access.webp' },
];

export const CREDENTIALS_NOTE =
  '[[Who holds which, and any company certifications such as Cyber Essentials or ISO 27001]]';
