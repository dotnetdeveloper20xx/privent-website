import { SITE } from '../core/site';
import { Point } from './point';

/** Every fact here is also on another page of the website. Keep them in step. */
export const ABOUT: readonly Point[] = [
  {
    title: 'Who we are',
    text: 'PRiVENT is a team of certified IDIRA (CyberArk) specialists, founded by Aamir Khan. We look after privileged access: the accounts that can change or stop everything in a company.',
  },
  {
    title: 'What we do',
    text: 'Health checks, upgrades, moves to Privilege Cloud, design and implementation, custom plugins and connectors, audit findings, and running the platform day to day.',
  },
  {
    title: 'Who we work with',
    text: 'Banks and financial services, such as LSEG, Nationwide and MUFG. Global brands, such as GSK, Reckitt and Sky. And consultancies that bring us in as their specialists.',
  },
  {
    title: 'How we work',
    text: 'In five stages: assess, design, build and test, hand over, and operate if you want us to stay. You can join at any stage. The people you meet are the people who do the work, and nothing changes without your approval.',
  },
  {
    title: 'What stays with you',
    text: 'The approved design, the test records, the runbooks and the audit evidence. You can run the platform without us.',
  },
  {
    title: 'Our certifications',
    text: 'CyberArk Guardian, CDE for PAM, CPC, EPM, Access and Cert SaaS, and Palo Alto Networks Certified Privileged Access Manager SaaS Engineer.',
  },
  {
    title: 'Where we are',
    text: `${SITE.address}. We work across the UK and Europe.`,
  },
  {
    title: 'How to reach us',
    text: `Write to ${SITE.email}, message or call ${SITE.phone}, or book an assessment. The first one carries no charge.`,
  },
];
