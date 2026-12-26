import { inject, Service, signal } from '@angular/core';
import { VisitMemory } from '../core/visit-memory';

/** Whether the chat box is open. It opens from the corner, from the footer, and once by itself. */
@Service()
export class ChatWindow {
  private readonly memory = inject(VisitMemory);
  private readonly shown = signal(false);
  private opener?: HTMLElement;

  readonly open = this.shown.asReadonly();
  /** Whether the visitor asked for it. If not, the box leaves the keyboard where it was. */
  asked = false;

  /** Give the button that was clicked, so that the focus can go back to it. */
  show(opener: HTMLElement, asked = true): void {
    this.opener = opener;
    this.asked = asked;
    this.shown.set(true);
    this.memory.remember('bot-met');
  }

  close(): void {
    if (this.shown()) {
      this.shown.set(false);
      // The button in the corner can take the focus again once it is visible.
      setTimeout(() => this.opener?.focus());
    }
  }
}
