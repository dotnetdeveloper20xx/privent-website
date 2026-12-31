import { SITE } from '../core/site';
import { Point } from './point';

/** Day of the last change to the text below. */
export const PRIVACY_UPDATED = '31 December 2026';

export const PRIVACY: readonly Point[] = [
  {
    title: 'Who we are',
    text: `${SITE.address}. We decide how your information is used and are responsible for it. Write to ${SITE.email} with any question about it.`,
  },
  {
    title: 'What we collect',
    text: 'Only what you type into a form: your name, company and work email, the answers you choose about your platform, such as products, version, size and timing, and any message or question you add. If you request a video call, also the times and the app you choose. Or just your email if you ask for new articles. The answers to the six quick questions and the health check stay in your browser, unless you choose to send your health check to us. So do the questions you type into the chat box, unless you choose to continue on WhatsApp.',
  },
  {
    title: 'Why we use it',
    text: 'To reply to your request, arrange your assessment or video call, answer your question or send you the articles you asked for. Nothing else. No decision about you is made by a computer.',
  },
  {
    title: 'Our legal reason',
    text: 'For requests and questions, our legitimate interest in answering the people who write to us, and the steps you ask for before a contract. For new articles, your consent, which you can take back at any time.',
  },
  {
    title: 'New articles by email',
    text: `We write only when we publish something new. To stop, reply “stop” to any of these emails or write to ${SITE.email}, and we take you off the list.`,
  },
  {
    title: 'Who sees it',
    text: 'The PRiVENT team, and the companies that run our website and our email for us. A form on this website becomes an email to us, with a copy to the address you type. The website itself does not keep what you send. To prevent misuse it counts the copies it sends each day, with your address in a scrambled form. If you choose WhatsApp, its own privacy policy applies to what you send there. The same goes for Zoom, Microsoft Teams or Google Meet when you join a video call. We do not sell your information or pass it on for marketing.',
  },
  {
    title: 'How long we keep it',
    text: 'Requests and questions: up to 3 months after our last contact, or longer if you become a client and we need them for our work together. Your address for new articles: until you ask us to stop. You can ask us to delete your information sooner.',
  },
  {
    title: 'Cookies and tracking',
    text: 'This website does not use cookies, and nothing on it follows you. Your own browser remembers two things, so that we do not repeat ourselves: that you closed the cookie message, and that our bot has said hello. Neither is sent to us, and you can clear both in your browser settings.',
  },
  {
    title: 'Your rights',
    text: 'You can ask to see, correct, move or delete your information, ask us to limit how we use it, or object to our using it. It is free, and we answer within one month.',
  },
  {
    title: 'If you are unhappy',
    text: `Send your complaint to ${SITE.email} with “Data complaint” in the subject. We confirm that we have it within 30 days, look into it and tell you the result without undue delay. You can also complain to the Information Commissioner’s Office at ico.org.uk.`,
  },
];
