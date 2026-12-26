import { Service, signal } from '@angular/core';

/** Whether the chat box is open. It can be opened from the corner button and from the footer. */
@Service()
export class ChatWindow {
  private readonly shown = signal(false);
  private opener?: HTMLElement;

  readonly open = this.shown.asReadonly();

  /** Give the button that was clicked, so that the focus can go back to it. */
  show(opener: HTMLElement): void {
    this.opener = opener;
    this.shown.set(true);
  }

  close(): void {
    if (this.shown()) {
      this.shown.set(false);
      // The button in the corner can take the focus again once it is visible.
      setTimeout(() => this.opener?.focus());
    }
  }
}
