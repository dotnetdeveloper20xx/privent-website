import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { WhatsAppLink } from '../ui/whats-app-link';
import { WhatsAppCard } from './whats-app-card';

@Component({
  imports: [WhatsAppCard, WhatsAppLink],
  template: `<a appWhatsApp="Hello & welcome">WhatsApp</a><app-whats-app-card />`,
})
class Page {}

describe('WhatsApp', () => {
  const showModal = vi.fn();

  beforeEach(() => {
    showModal.mockReset();
    HTMLDialogElement.prototype.showModal = showModal;
  });

  const click = async (phone: boolean) => {
    vi.stubGlobal('matchMedia', () => ({ matches: phone }));
    const fixture = TestBed.createComponent(Page);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const link = page.querySelector('a');
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    link?.dispatchEvent(event);
    await fixture.whenStable();
    vi.unstubAllGlobals();
    return { page, link, event };
  };

  it('shows the number and calls the app without leaving the page', async () => {
    const { page, link, event } = await click(false);
    expect(link?.href).toBe('https://wa.me/447889476342?text=Hello%20%26%20welcome');
    expect(showModal).toHaveBeenCalledOnce();
    expect(page.querySelector('dialog')?.textContent).toContain('+44 7889 476342');
    expect(event.defaultPrevented).toBe(true);
    expect(document.querySelector('iframe')?.src).toBe(
      'whatsapp://send?phone=447889476342&text=Hello%20%26%20welcome',
    );
  });

  it('lets a phone follow the link, with the number waiting on our page', async () => {
    const { event } = await click(true);
    expect(showModal).toHaveBeenCalledOnce();
    expect(event.defaultPrevented).toBe(false);
  });
});
