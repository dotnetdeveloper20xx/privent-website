import { computed, Directive, inject, input } from '@angular/core';
import { WhatsApp, whatsAppPage } from '../core/whats-app';

/** A link that opens WhatsApp and shows our number: `<a appWhatsApp="Hello">`. */
@Directive({
  selector: 'a[appWhatsApp]',
  host: {
    '[href]': 'address()',
    target: '_blank',
    rel: 'noopener',
    'aria-haspopup': 'dialog',
    '(click)': 'start()',
  },
})
export class WhatsAppLink {
  private readonly whatsApp = inject(WhatsApp);

  /** Words that are already typed in the chat. */
  readonly message = input('', { alias: 'appWhatsApp' });
  protected readonly address = computed(() => whatsAppPage(this.message()));

  /** Returning false stops the link. */
  protected start(): boolean {
    return this.whatsApp.start(this.message());
  }
}
