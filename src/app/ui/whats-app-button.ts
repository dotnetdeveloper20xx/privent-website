import { Directive, inject, input } from '@angular/core';
import { WhatsApp } from '../core/whats-app';

/** A button that opens the card with our number and WhatsApp: `<button appWhatsApp="Hello">`. */
@Directive({
  selector: 'button[appWhatsApp]',
  host: { type: 'button', 'aria-haspopup': 'dialog', '(click)': 'whatsApp.show(message())' },
})
export class WhatsAppButton {
  protected readonly whatsApp = inject(WhatsApp);

  /** Words that are already typed in the chat. */
  readonly message = input('', { alias: 'appWhatsApp' });
}
