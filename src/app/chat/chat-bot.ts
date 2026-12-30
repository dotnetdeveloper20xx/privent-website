import { computed, inject, Service, signal } from '@angular/core';
import {
  CHAT_BROWSE,
  CHAT_STARTERS,
  CHAT_SUBJECTS,
  CHAT_WELCOME,
  ChatAnswer,
  ChatLink,
} from '../content/chat';
import { PLATFORM_VERSIONS, versionAdvice } from '../content/versions';
import { ArticleSearch } from '../core/article-search';

export interface ChatReply {
  readonly text: string;
  /** The detail under the text, one point each. */
  readonly more?: readonly string[];
  readonly links?: readonly ChatLink[];
  /** Questions to ask next. */
  readonly next?: readonly string[];
  readonly person?: true;
}

export interface ChatMessage extends ChatReply {
  readonly from: 'visitor' | 'assistant';
}

const ANSWERS = CHAT_SUBJECTS.flatMap(({ answers }) => answers);

/** How long an answer takes to appear, so that it is noticed. */
const PAUSE = 450;

/** Words that say nothing about the subject of a question. */
const SMALL_WORDS = new Set(
  'a an and any are about at be can could do does for from get give have has how i if in is it its me my need of on or our please should so tell that the there this to us want was we what when where which who why will with would you your explain mean means know cyberark idira'.split(
    ' ',
  ),
);

/** Answers from the content of the website. Runs in the browser and sends nothing anywhere. */
@Service()
export class ChatBot {
  private readonly articles = inject(ArticleSearch);
  private readonly conversation = signal<readonly ChatMessage[]>([
    { from: 'assistant', text: CHAT_WELCOME, next: [...CHAT_STARTERS, CHAT_BROWSE] },
  ]);
  private readonly waiting = signal(0);
  readonly messages = this.conversation.asReadonly();
  /** Whether an answer is on its way. */
  readonly busy = computed(() => this.waiting() > 0);

  /** Questions that look like what the visitor is typing. */
  suggest(typed: string): readonly string[] {
    const text = plain(typed);
    const words = text.split(' ').filter((word) => word.length > 2 && !SMALL_WORDS.has(word));
    if (!words.length) {
      return [];
    }
    const scored = ANSWERS.map((answer) => {
      const question = plain(answer.question);
      const inQuestion = words.filter((word) => question.includes(` ${word}`)).length;
      return { question: answer.question, score: 3 * inQuestion + score(answer, text) };
    });
    return scored
      .filter((item) => item.score > 1)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ question }) => question);
  }

  async ask(question: string): Promise<void> {
    this.add({ from: 'visitor', text: question });
    this.waiting.update((count) => count + 1);
    const [reply] = await Promise.all([
      this.reply(question),
      new Promise((resolve) => setTimeout(resolve, PAUSE)),
    ]);
    this.waiting.update((count) => count - 1);
    this.add({ from: 'assistant', ...reply });
  }

  async reply(question: string): Promise<ChatReply> {
    const text = plain(question);

    if (text === plain(CHAT_BROWSE)) {
      return { text: 'Of course. Which subject?', next: CHAT_SUBJECTS.map(({ name }) => name) };
    }
    const subjectAsked = CHAT_SUBJECTS.find(({ name }) => plain(name) === text);
    if (subjectAsked) {
      return {
        text: 'Here is what I can answer about that.',
        next: subjectAsked.answers.map((answer) => answer.question),
      };
    }

    // "15.2", "v12" and "14.4.1" are versions. "ISO 27001" is not.
    const version = /\sv?(1[0-5])(?:\.(\d))?(?:\.\d+)*\s/.exec(text);
    if (version && !/\s(iso|days?|weeks?|months?|years?)\s/.test(text)) {
      return versionReply(version[1], version[2]);
    }
    if (/^\s(hi|hello|hey|good (morning|afternoon|evening))\s*$/.test(text)) {
      return { text: 'Hello. What would you like to know?', next: [...CHAT_STARTERS, CHAT_BROWSE] };
    }
    if (/^\s(thanks|thank you|ok|okay|great|bye|goodbye)\b/.test(text)) {
      return { text: 'You are welcome. Our team is on WhatsApp if you need more.', person: true };
    }

    const answer = bestAnswer(withoutTypingErrors(text));
    if (answer) {
      const { more, links, next, person } = answer;
      return { text: answer.text, more, links, next, person };
    }

    const subject = text
      .split(' ')
      .filter((word) => word && !SMALL_WORDS.has(word))
      .join(' ');
    if (subject) {
      await this.articles.load();
      const found = this.articles.find(subject).slice(0, 3);
      if (found.length) {
        return {
          text: 'I do not have a short answer to that, but our engineers have written about it:',
          links: found.map(({ title, slug }) => ({ label: title, path: `/blog/${slug}` })),
          person: true,
        };
      }
    }
    return {
      text: 'I do not know that one, and I would rather not guess. Ask our team on WhatsApp, or try one of these.',
      next: [...CHAT_STARTERS, CHAT_BROWSE],
      person: true,
    };
  }

  private add(message: ChatMessage): void {
    this.conversation.update((messages) => [...messages, message]);
  }
}

function versionReply(major: string, minor: string | undefined): ChatReply {
  const links = [
    { label: 'What to do next', path: '/services/cyberark-upgrades', fragment: 'exhibit' },
  ];
  const known = PLATFORM_VERSIONS.map(({ version }) => version);
  const asked = `${major}.${minor ?? ''}`;
  const matches = known.filter((version) =>
    minor ? version === asked : version.startsWith(asked),
  );

  if (matches.length === 1) {
    const { headline, text } = versionAdvice(matches[0], new Date());
    return { text: `${headline}. ${text}`, links };
  }
  if (matches.length) {
    return { text: `Which ${major}? These are the ones I know.`, next: matches };
  }
  if (Number(asked) < 12.6 || major === '13') {
    const { headline, text } = versionAdvice(minor ? asked : `${major}.x`, new Date());
    return { text: `${headline}. ${text}`, links };
  }
  return {
    text: `I do not have dates for ${minor ? asked : major}. Our team can look it up with you.`,
    links,
    person: true,
  };
}

/** How well the words of an answer fit a question. */
function score({ words }: ChatAnswer, text: string): number {
  return words
    .filter((word) => text.includes(plain(word).trimEnd()))
    .reduce((sum, word) => sum + (/[ -]/.test(word) ? 3 : WEAK.has(word) ? 1 : 2), 0);
}

/** The answer whose words the question uses most. A phrase counts for more than a word. */
function bestAnswer(text: string): ChatAnswer | undefined {
  const scores = ANSWERS.map((answer) =>
    plain(answer.question) === text ? Infinity : score(answer, text),
  );
  const best = Math.max(...scores);
  return best > 0 ? ANSWERS[scores.indexOf(best)] : undefined;
}

const KNOWN_WORDS = [
  ...new Set(ANSWERS.flatMap(({ words }) => words).filter((word) => /^[a-z]{5,}$/.test(word))),
];

/** Every word the answers know, also inside a phrase. These are never replaced. */
const CORRECT = ANSWERS.flatMap(({ words }) => words.flatMap((word) => word.split(' ')));

/** Replaces a word that is nearly a word the answers know: "upgrde", "assesment". */
function withoutTypingErrors(text: string): string {
  return text.replace(/[a-z]{4,}/g, (typed) =>
    SMALL_WORDS.has(typed) || CORRECT.some((word) => typed.startsWith(word) && word.length > 3)
      ? typed
      : (KNOWN_WORDS.find((word) => isNear(typed, word)) ?? typed),
  );
}

/** Whether one letter was added, left out or swapped with the next. A changed letter can be another word. */
function isNear(typed: string, word: string): boolean {
  let start = 0;
  while (start < word.length && typed[start] === word[start]) {
    start++;
  }
  const [a, b] = [typed.slice(start), word.slice(start)];
  return (
    a.slice(1) === b ||
    a === b.slice(1) ||
    (a.slice(2) === b.slice(2) && a[0] === b[1] && a[1] === b[0])
  );
}

/** Words that are in many questions, so a more exact word wins over them. */
const WEAK = new Set(
  'help why name idira people version offer talk products data tool call book extra steps down issue problem machine finding assess assessment vault worked failing fails failed error fix'.split(
    ' ',
  ),
);

/** Lower case words with one space around each. Keeps the dot in 15.2. */
function plain(text: string): string {
  return ` ${text.toLowerCase()} `.replace(/\.(?!\d)|[^\p{L}\p{N}.]+/gu, ' ').replace(/ +/g, ' ');
}
