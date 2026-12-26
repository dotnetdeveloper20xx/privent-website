import { SITE } from '../core/site';
import { Point } from './point';

export const PRIVACY: readonly Point[] = [
  {
    title: 'Who we are',
    text: `${SITE.address}. Write to ${SITE.email} with any question about your information.`,
  },
  {
    title: 'What we collect',
    text: 'Only what you type into a form: your name, company and work email, the answers you choose about your platform, such as products, version, size and timing, and any message you add. Or just your email if you ask for new articles. The self-check answers stay in your browser. So do the questions you type into the chat box, unless you choose to continue on WhatsApp.',
  },
  {
    title: 'Why we collect it',
    text: 'To reply to your request, arrange your assessment or send you the articles you asked for. Nothing else.',
  },
  {
    title: 'Who sees it',
    text: 'The PRiVENT team, and the providers that carry our email. We do not sell it or pass it on for marketing.',
  },
  {
    title: 'How long we keep it',
    text: 'For as long as we need it to deal with your request. You can ask us to delete it at any time.',
  },
  {
    title: 'Cookies and tracking',
    text: 'This website does not set advertising or tracking cookies. If you close the small privacy note, your browser remembers that, and nothing is sent to us.',
  },
  {
    title: 'Your rights',
    text: 'You can ask to see, correct or delete your information, or ask us to stop using it. If you are unhappy with our answer, you can complain to the Information Commissioner’s Office at ico.org.uk.',
  },
];
