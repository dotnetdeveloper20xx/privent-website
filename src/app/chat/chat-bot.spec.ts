import { TestBed } from '@angular/core/testing';
import { ARTICLES } from '../content/articles';
import { CHAT_BROWSE, CHAT_STARTERS, CHAT_SUBJECTS } from '../content/chat';
import { SERVICE_PAGES } from '../content/service-pages';
import { ChatBot } from './chat-bot';

const ANSWERS = CHAT_SUBJECTS.flatMap(({ answers }) => answers);
const QUESTIONS = ANSWERS.map(({ question }) => question);

describe('ChatBot', () => {
  const reply = (question: string) => TestBed.inject(ChatBot).reply(question);
  const answerTo = (question: string) =>
    ANSWERS.find((answer) => answer.question === question)?.text;

  it('answers each of its own questions, and offers only questions it can answer', async () => {
    expect(new Set(QUESTIONS).size).toBe(QUESTIONS.length);
    for (const { question, text, more = [], next = [] } of ANSWERS) {
      expect(await reply(question), question).toMatchObject({ text, more });
      expect(more.length, question).toBeGreaterThan(1);
      for (const offered of next.filter((label) => !/^\d/.test(label))) {
        expect(QUESTIONS, question).toContain(offered);
      }
    }
    expect(QUESTIONS).toEqual(expect.arrayContaining([...CHAT_STARTERS]));
  });

  it('links only to services and articles that exist', () => {
    const paths = ANSWERS.flatMap(({ links = [] }) => links.map(({ path }) => path));
    const articles = ARTICLES.map(({ slug }) => `/blog/${slug}`);
    const services = SERVICE_PAGES.map(({ path }) => path);
    expect(articles).toEqual(
      expect.arrayContaining(paths.filter((path) => path.startsWith('/blog/'))),
    );
    expect(services).toEqual(
      expect.arrayContaining(paths.filter((path) => path.startsWith('/services/'))),
    );
  });

  it.each([
    ['how much do you charge?', 'What does an assessment cost?'],
    ['is the assessment free', 'What does an assessment cost?'],
    ['what would an upgrade cost', 'What do your services cost?'],
    ['Our CPM is failing to change passwords', 'Why do password changes fail?'],
    ['cyberark is broken', 'Something is not working. Can you look at it?'],
    ['can you upgrde our vault', 'Can you upgrade our platform?'],
    ['help with an upgrade', 'Can you upgrade our platform?'],
    ['We want to migrate to SaaS', 'Can you move us to Privilege Cloud?'],
    ['the auditors are coming next month', 'We have an audit coming. What can you do?'],
    ['ISO 27001', 'We have an audit coming. What can you do?'],
    ['I need a plugin for an old mainframe', 'Do you build custom plugins and connectors?'],
    ['who is your founder', 'Who is in the team?'],
    ['are you certified', 'Which certifications do you hold?'],
    ['which banks have you worked with', 'Who have you worked with?'],
    ['we are a bank', 'Do you work with banks?'],
    ['what does the assesment cost', 'What does an assessment cost?'],
    ['what is a PVWA', 'What do Vault, CPM, PVWA and PSM mean?'],
    ['why did cyberark change its name to idira', 'Why is CyberArk now called IDIRA?'],
    ['who is palo alto', 'Who is Palo Alto Networks?'],
    ['how long does an upgrade take', 'How long does it take?'],
    ['do you have 24/7 support', 'What are your support hours?'],
    ['where is your office', 'Where are you based?'],
    ['can I speak to a human', 'How do I talk to a person?'],
    ['can I call you', 'How do I talk to a person?'],
    ['can we have a zoom call', 'Can we have a video call?'],
    ['I would like to book a meeting', 'Can we have a video call?'],
    ['do you sell licenses', 'Do you sell licences?'],
    ['are you a robot', 'What happens to what I type here?'],
    ['do you train administrators', 'Do you offer training?'],
    ['what is just in time access', 'What is zero standing privilege?'],
    ['is there a job for me', 'Do you have any jobs?'],
    ['can you manage our platform for us', 'Can you run the platform for us?'],
    ['will there be downtime', 'How do you keep changes safe?'],
    ['what is PAM', 'What is privileged access management?'],
    ['are you compliance', 'Is PRiVENT certified for ISO 27001 or Cyber Essentials?'],
    ['are you ISO 27001 certified', 'Is PRiVENT certified for ISO 27001 or Cyber Essentials?'],
    ['do you have cyber essentials', 'Is PRiVENT certified for ISO 27001 or Cyber Essentials?'],
    ['tell me about your design', 'How do you design a platform?'],
    ['how do we name our safes', 'How should we organise our Safes?'],
    ['which accounts should we onboard first', 'Which accounts should we protect first?'],
    ['we need disaster recovery', 'How do we plan for the loss of a site?'],
    ['what is break glass', 'What is a break-glass account?'],
    ['does it work with ServiceNow', 'How do we connect it to our other systems?'],
    ['do we need mfa', 'Do we need multi-factor authentication?'],
    ['passwords in our scripts', 'How do applications get a password?'],
    ['rotation keeps failing', 'Why do password changes fail?'],
    ['PSM sessions are slow', 'Why are sessions slow or dropping?'],
    ['users bypass the PSM', 'People go round the platform. What can we do?'],
    ['our cyberark engineer has left', 'The person who built our platform has left. What now?'],
    ['what could make an upgrade fail', 'What can stop an upgrade?'],
    ['we were hacked', 'We patched a security flaw. Are we safe now?'],
    ['what do auditors ask', 'What do auditors ask about privileged access?'],
    ['what is EPM', 'What is the difference between EPM and PAM?'],
    ['is BeyondTrust better', 'How does IDIRA compare with other products?'],
    ['what is Cortex', 'What else does Palo Alto Networks make?'],
    ['where do we start', 'Where should we start?'],
    ['should we use SIA', 'Should we use SIA or PSM?'],
    ['I cannot connect to a server', 'Somebody cannot connect. What should we check?'],
    ['which ports do we open', 'Which firewall ports does the cloud version need?'],
    ['our project has stalled', 'Can you rescue a stalled project?'],
    ['what is SRS', 'What is the difference between the CPM and the Secrets Rotation Service?'],
    ['what does DORA require', 'What does DORA ask about privileged access?'],
    ['how do I unsubscribe', 'How do I subscribe to new articles, or stop?'],
    ['contractors need access', 'How do suppliers get access?'],
    [
      'our connector servers run an old windows',
      'Our connector servers run an old Windows. What should we do?',
    ],
  ])('understands "%s"', async (question, meant) => {
    expect((await reply(question)).text).toBe(answerTo(meant));
  });

  it('knows the versions', async () => {
    expect((await reply('we run 14.4')).text).toContain('14.4');
    expect((await reply('v14')).next?.length).toBeGreaterThan(1);
    expect((await reply('is 11 supported')).text).toBeTruthy();
  });

  it('shows every question by subject', async () => {
    const subjects = (await reply(CHAT_BROWSE)).next ?? [];
    const questions = await Promise.all(subjects.map(async (name) => (await reply(name)).next));
    expect(questions.flat()).toEqual(QUESTIONS);
  });

  it('suggests questions while the visitor types', () => {
    const suggest = (typed: string) => TestBed.inject(ChatBot).suggest(typed);
    expect(suggest('safe')).toContain('How should we organise our Safes?');
    expect(suggest('upgr').length).toBeGreaterThan(1);
    expect(suggest('how do')).toEqual([]);
    expect(suggest('pizza')).toEqual([]);
  });

  it('does not guess', async () => {
    const { text, person } = await reply('best pizza recipe');
    expect(text).toContain('rather not guess');
    expect(person).toBe(true);
  });
});
