import { Service, signal } from '@angular/core';
import { SITE } from './site';

const DIGITS = SITE.phone.replace(/\D/g, '');

/** Opens the app, where it is installed. */
export function whatsAppApp(message: string): string {
  return `whatsapp://send?phone=${DIGITS}&text=${encodeURIComponent(message)}`;
}

/** WhatsApp's own page, for a browser. */
export function whatsAppPage(message: string): string {
  return `https://wa.me/${DIGITS}?text=${encodeURIComponent(message)}`;
}

/**
 * Whether our WhatsApp card is open. Every WhatsApp button only opens the card. The visitor opens
 * WhatsApp from there, because it can be missing or blocked, and the number works for everybody.
 */
@Service()
export class WhatsApp {
  private readonly visible = signal(false);
  private readonly text = signal('');

  readonly open = this.visible.asReadonly();
  /** What the visitor wants to say. They still have to send it. */
  readonly message = this.text.asReadonly();

  show(message: string): void {
    this.text.set(message);
    this.visible.set(true);
  }

  close(): void {
    this.visible.set(false);
  }
}
