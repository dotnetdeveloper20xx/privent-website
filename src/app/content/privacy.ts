import { SITE } from '../core/site';
import { Point } from './point';

export const PRIVACY: readonly Point[] = [
  {
    title: 'Who we are',
    text: `${SITE.address}. Write to ${SITE.email} with any question about your information.`,
  },
  {
    title: 'What we collect',
    text: 'Only what you type into a form: your name, company and work email, the answers you choose about your platform, such as products, version, size and timing, and any message you add. Or just your email if you ask for new articles. The answers to the six quick questions and the health check stay in your browser, unless you choose to send your health check to us. So do the questions you type into the chat box, unless you choose to continue on WhatsApp.',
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
    text: 'This website does not use cookies, and nothing on it follows you. Your own browser remembers two things, so that we do not repeat ourselves: that you closed the cookie message, and that our bot has said hello. Neither is sent to us, and you can clear both in your browser settings.',
  },
  {
    title: 'Your rights',
    text: 'You can ask to see, correct or delete your information, or ask us to stop using it. If you are unhappy with our answer, you can complain to the Information Commissioner’s Office at ico.org.uk.',
  },
];
