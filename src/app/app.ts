import { ViewportScroller } from '@angular/common';
import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, pairwise } from 'rxjs';
import { Chat } from './chat/chat';
import { CookieMessage } from './layout/cookie-message';
import { Footer } from './layout/footer';
import { Header } from './layout/header';
import { WhatsAppCard } from './layout/whats-app-card';

@Component({
  selector: 'app-root',
  imports: [Chat, CookieMessage, Footer, Header, RouterOutlet, WhatsAppCard],
  template: `
    <button
      type="button"
      class="sr-only z-20 rounded-control bg-white px-4 py-3 font-semibold text-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      (click)="focusMain()"
    >
      Skip to content
    </button>
    <app-header class="print:hidden" />
    <main #main tabindex="-1">
      <router-outlet />
    </main>
    <app-footer class="print:hidden" />
    <app-cookie-message class="print:hidden" />
    <app-whats-app-card />
    @defer (on idle) {
      <app-chat class="print:hidden" />
    }
  `,
})
export class App {
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  constructor() {
    // Links to part of a page stop below the menu that stays at the top.
    inject(ViewportScroller).setOffset([0, 112]);

    // After moving to another page, start keyboard and screen reader users at its content.
    const router = inject(Router);
    router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        map((event) => event.urlAfterRedirects.split(/[?#]/)[0]),
        pairwise(),
        filter(([before, after]) => before !== after),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.focusMain());
  }

  protected focusMain(): void {
    this.main().nativeElement.focus({ preventScroll: true });
  }
}
