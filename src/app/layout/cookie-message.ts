import { afterNextRender, Component, computed, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { VisitMemory } from '../core/visit-memory';
import { Icon } from '../ui/icon';

/**
 * Shown on the first visit. The website uses no cookies, so there is nothing to accept or refuse and
 * the page stays usable behind it. If that changes, for example with a robot check or statistics,
 * this must offer a real choice before anything is stored.
 */
@Component({
  selector: 'app-cookie-message',
  imports: [Icon, MatButton, RouterLink],
  template: `
    @if (visible()) {
      <section
        aria-labelledby="cookie-title"
        class="fixed inset-x-3 bottom-3 z-30 mx-auto flex max-w-[38.75rem] animate-[appear_400ms_ease-out] flex-col gap-4 rounded-panel border border-line bg-white p-[clamp(1.125rem,2.4vw,1.75rem)] shadow-[0_24px_70px_rgb(24_35_93/0.35)] sm:bottom-6"
      >
        <div class="flex items-start gap-4">
          <span
            class="grid size-12 shrink-0 place-items-center rounded-full bg-ok-soft text-ok max-sm:hidden"
          >
            <app-icon name="verified_user" />
          </span>
          <div class="flex flex-col gap-1.5">
            <h2 id="cookie-title" class="text-[1.4375rem] leading-tight">We do not use cookies</h2>
            <p class="text-[1.0625rem] leading-normal text-body">
              Nothing here follows you, so there is nothing to accept or refuse. We only see what
              you choose to send us.
            </p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3.5 sm:pl-16">
          <button matButton="filled" type="button" (click)="close()">OK, thank you</button>
          <a class="font-semibold text-brand underline underline-offset-4" routerLink="/privacy"
            >How we look after your information</a
          >
        </div>
      </section>
    }
  `,
})
export class CookieMessage {
  private readonly memory = inject(VisitMemory);
  /** Pages are built in advance, so the browser decides whether to show it. */
  private readonly inBrowser = signal(false);
  protected readonly visible = computed(
    () => this.inBrowser() && !this.memory.has('cookie-message-closed'),
  );

  constructor() {
    afterNextRender(() => this.inBrowser.set(true));
  }

  protected close(): void {
    this.memory.remember('cookie-message-closed');
  }
}
