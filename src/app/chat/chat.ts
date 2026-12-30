import { Component, effect, ElementRef, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { VisitMemory } from '../core/visit-memory';
import { Icon } from '../ui/icon';
import { BotFace } from './bot-face';
import { ChatPanel } from './chat-panel';
import { ChatWindow } from './chat-window';

/** Time to look at the page before the bot says hello. */
const PAUSE = 4000;

/**
 * The button in the corner of every page that opens the chat box. On a first visit the bot comes up
 * by itself, once: as the open box on a large screen, and as a short hello on a small one.
 */
@Component({
  selector: 'app-chat',
  imports: [BotFace, ChatPanel, Icon],
  template: `
    @if (hello() && !chat.open()) {
      <div
        class="fixed right-4 bottom-[5.25rem] z-10 flex max-w-[16.875rem] animate-[appear_400ms_ease-out] items-start rounded-card rounded-br-[4px] border border-line bg-white shadow-[0_10px_30px_rgb(24_35_93/0.25)]"
      >
        <button
          type="button"
          class="cursor-pointer py-3 pl-4 text-left text-[1.0625rem] leading-snug font-medium"
          (click)="chat.show(opener)"
        >
          Hello, I am the PRiVENT bot. Can I help you find something?
        </button>
        <button
          type="button"
          class="grid size-11 shrink-0 cursor-pointer place-items-center text-muted"
          aria-label="Close this message"
          (click)="hello.set(false)"
        >
          <app-icon name="close" />
        </button>
      </div>
    }
    <button
      #opener
      type="button"
      class="fixed right-4 bottom-4 z-10 inline-flex min-h-14 cursor-pointer items-center gap-2.5 rounded-button border border-white/30 bg-brand px-2.5 text-[1.0625rem] font-semibold text-white shadow-[0_10px_30px_rgb(24_35_93/0.35)] transition-colors hover:bg-navy sm:pr-6 sm:pl-4"
      [class.invisible]="chat.open()"
      [attr.aria-expanded]="chat.open()"
      (click)="chat.show(opener)"
    >
      <app-bot-face class="size-9 sm:size-8" /><span class="max-sm:sr-only">Ask us</span>
    </button>
    @if (chat.open()) {
      @defer {
        <app-chat-panel (closed)="chat.close()" />
      }
    }
  `,
  host: { '(keydown.escape)': 'chat.close()' },
})
export class Chat {
  private readonly memory = inject(VisitMemory);
  private readonly router = inject(Router);
  private readonly corner = viewChild.required<ElementRef<HTMLButtonElement>>('opener');
  private readonly address = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly chat = inject(ChatWindow);
  /** The short hello on a small screen, where the open box would cover the page. */
  protected readonly hello = signal(false);

  constructor() {
    effect((onCleanup) => {
      // Not on top of the cookie message, not over a form, and never twice.
      if (
        !this.memory.has('cookie-message-closed') ||
        this.memory.has('bot-met') ||
        /^\/(assessment|video-call)/.test(this.address())
      ) {
        return;
      }
      const timer = setTimeout(() => this.comeUp(), PAUSE);
      onCleanup(() => clearTimeout(timer));
    });
  }

  private comeUp(): void {
    if (window.innerWidth >= 1024) {
      this.chat.show(this.corner().nativeElement, false);
    } else {
      this.hello.set(true);
      this.memory.remember('bot-met');
    }
  }
}
