import {
  afterNextRender,
  afterRenderEffect,
  Component,
  computed,
  ElementRef,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHAT_BROWSE } from '../content/chat';
import { SITE } from '../core/site';
import { Icon } from '../ui/icon';
import { BotFace } from './bot-face';
import { ChatBot } from './chat-bot';
import { ChatWindow } from './chat-window';

/** The chat box: the conversation, a field for the next question and the way to a person. */
@Component({
  selector: 'app-chat-panel',
  imports: [BotFace, Icon, RouterLink],
  templateUrl: './chat-panel.html',
  host: {
    role: 'dialog',
    'aria-label': 'Chat with PRiVENT',
    class:
      'fixed inset-x-2 bottom-2 z-20 flex h-[min(40rem,calc(100dvh-1rem))] flex-col overflow-hidden rounded-panel border border-line bg-white shadow-[0_18px_60px_rgb(24_35_93/0.4)] sm:left-auto sm:right-4 sm:bottom-4 sm:w-[25rem] sm:max-h-[calc(100dvh-6.25rem)]',
  },
})
export class ChatPanel {
  readonly closed = output();

  private readonly bot = inject(ChatBot);
  private readonly chat = inject(ChatWindow);
  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly log = viewChild.required<ElementRef<HTMLElement>>('log');

  protected readonly messages = this.bot.messages;
  protected readonly busy = this.bot.busy;
  protected readonly typed = signal('');
  protected readonly suggestions = computed(() => this.bot.suggest(this.typed()));
  protected readonly browse = CHAT_BROWSE;
  /** WhatsApp, with the last question already typed. The visitor still has to send it. */
  protected readonly whatsApp = computed(() => {
    const question = this.messages()
      .filter(({ from }) => from === 'visitor')
      .at(-1)?.text;
    const text = question
      ? `Hello PRiVENT, I have a question from your website: ${question}`
      : 'Hello PRiVENT, I have a question.';
    return `${SITE.whatsApp}?text=${encodeURIComponent(text)}`;
  });

  constructor() {
    afterNextRender(() => {
      if (this.chat.asked) {
        this.field().nativeElement.focus({ preventScroll: true });
      }
    });

    // Shows the latest question at the top, so a long answer is read from its start.
    afterRenderEffect(() => {
      if (this.messages().length > 1) {
        const log = this.log().nativeElement;
        const questions = log.querySelectorAll<HTMLElement>('[data-from="visitor"]');
        const last = questions[questions.length - 1];
        log.scrollTop = last ? last.offsetTop - log.offsetTop - 16 : 0;
      }
    });
  }

  protected send(): void {
    const field = this.field().nativeElement;
    const question = field.value.trim();
    if (question) {
      this.clear();
      void this.bot.ask(question);
    }
  }

  /** A suggestion takes the place of what was typed. */
  protected complete(question: string): void {
    this.clear();
    this.choose(question);
  }

  private clear(): void {
    this.field().nativeElement.value = '';
    this.typed.set('');
  }

  protected choose(question: string): void {
    void this.bot.ask(question);
    this.field().nativeElement.focus({ preventScroll: true });
  }

  /** On a phone the box covers the page, so it makes way for the page that was asked for. */
  protected followed(): void {
    if (window.innerWidth < 640) {
      this.closed.emit();
    }
  }
}
