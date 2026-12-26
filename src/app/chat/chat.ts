import { Component, inject } from '@angular/core';
import { BotFace } from './bot-face';
import { ChatPanel } from './chat-panel';
import { ChatWindow } from './chat-window';

/** The button in the corner of every page that opens the chat box. */
@Component({
  selector: 'app-chat',
  imports: [BotFace, ChatPanel],
  template: `
    <button
      #opener
      type="button"
      class="fixed right-4 bottom-4 z-10 inline-flex min-h-14 cursor-pointer items-center gap-2.5 rounded-button border border-white/30 bg-brand px-2.5 sm:pr-6 sm:pl-4 text-[17px] font-semibold text-white shadow-[0_10px_30px_rgb(24_35_93/0.35)] transition-colors hover:bg-navy"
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
  protected readonly chat = inject(ChatWindow);
}
