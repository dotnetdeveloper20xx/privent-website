import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { WhatsAppButton } from '../ui/whats-app-button';
import { WhatsAppCard } from './whats-app-card';

@Component({
  imports: [WhatsAppCard, WhatsAppButton],
  template: `<button appWhatsApp="Hello & welcome">WhatsApp</button><app-whats-app-card />`,
})
class Page {}

describe('WhatsApp', () => {
  it('opens only our card, which has the number and the links to WhatsApp', async () => {
    const showModal = vi.fn();
    HTMLDialogElement.prototype.showModal = showModal;
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Page);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    expect(showModal).not.toHaveBeenCalled();

    page.querySelector('button')?.click();
    await fixture.whenStable();
    expect(showModal).toHaveBeenCalledOnce();
    expect(page.querySelector('dialog')?.textContent).toContain('+44 7889 476342');
    expect([...page.querySelectorAll('dialog a')].map((link) => link.getAttribute('href'))).toEqual(
      [
        'whatsapp://send?phone=447889476342&text=Hello%20%26%20welcome',
        'tel:+447889476342',
        'https://wa.me/447889476342?text=Hello%20%26%20welcome',
        '/video-call',
      ],
    );
  });
});
