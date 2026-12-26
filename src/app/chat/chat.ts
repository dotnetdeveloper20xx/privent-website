import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { BotFace } from './bot-face';
import { ChatPanel } from './chat-panel';

/** The button in the corner of every page that opens the chat box. */
@Component({
  selector: 'app-chat',
  imports: [BotFace, ChatPanel],
  template: `
    <button
      #opener
      type="button"
      class="fixed right-4 bottom-4 z-10 inline-flex min-h-14 cursor-pointer items-center gap-2.5 rounded-button border border-white/30 bg-brand px-2.5 sm:pr-6 sm:pl-4 text-[17px] font-semibold text-white shadow-[0_10px_30px_rgb(24_35_93/0.35)] transition-colors hover:bg-navy"
      [class.invisible]="open()"
      [attr.aria-expanded]="open()"
      (click)="open.set(true)"
    >
      <app-bot-face class="size-9 sm:size-8" /><span class="max-sm:sr-only">Ask us</span>
    </button>
    @if (open()) {
      @defer {
        <app-chat-panel (closed)="close()" />
      }
    }
  `,
  host: { '(keydown.escape)': 'close()' },
})
export class Chat {
  private readonly opener = viewChild.required<ElementRef<HTMLButtonElement>>('opener');
  protected readonly open = signal(false);

  protected close(): void {
    if (this.open()) {
      this.open.set(false);
      // The button can take the focus again once it is visible.
      setTimeout(() => this.opener().nativeElement.focus());
    }
  }
}
