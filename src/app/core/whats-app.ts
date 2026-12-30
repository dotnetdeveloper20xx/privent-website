import { DOCUMENT, inject, Service, signal } from '@angular/core';
import { SITE } from './site';

const DIGITS = SITE.phone.replace(/\D/g, '');

/** WhatsApp's own page: opens the app on a phone, and works in a browser without it. */
export function whatsAppPage(message = ''): string {
  return `https://wa.me/${DIGITS}${message && `?text=${encodeURIComponent(message)}`}`;
}

/** Opens a WhatsApp chat, and shows our number for those who do not have the app. */
@Service()
export class WhatsApp {
  private readonly document = inject(DOCUMENT);
  private readonly visible = signal(false);
  private readonly text = signal('');

  /** Whether our number is on the screen. */
  readonly open = this.visible.asReadonly();
  /** What the visitor wants to say. They still have to send it. */
  readonly message = this.text.asReadonly();

  /**
   * Shows the number and tries to open the app. Returns true when the link must do the opening: on
   * a phone the page of WhatsApp hands over to the app. On a computer it would cover our number, so
   * we call the app directly, from a hidden frame because some browsers show an error without it.
   */
  start(message: string): boolean {
    this.text.set(message);
    this.visible.set(true);
    if (this.document.defaultView?.matchMedia?.('(pointer: coarse)').matches) {
      return true;
    }
    const frame = this.document.createElement('iframe');
    frame.hidden = true;
    frame.src = `whatsapp://send?phone=${DIGITS}&text=${encodeURIComponent(message)}`;
    this.document.body.append(frame);
    setTimeout(() => frame.remove(), 3000);
    return false;
  }

  close(): void {
    this.visible.set(false);
  }
}
