import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { FOOTER_NAV, SITE } from '../core/site';
import { Icon } from '../ui/icon';
import { IconName } from '../ui/icons';

interface Contact {
  readonly href: string;
  readonly icon: IconName;
  readonly label: string;
}

/** One slim row. The other links open above it. */
@Component({
  selector: 'app-footer',
  imports: [Icon, RouterLink],
  template: `
    <footer class="footer-field text-on-navy">
      <div class="wrap-wide">
        <nav
          id="more-links"
          aria-label="Footer"
          class="flex-wrap gap-x-14 gap-y-5 border-b border-white/20 py-5"
          [class.flex]="open()"
          [class.hidden]="!open()"
        >
          @for (group of nav; track group.title) {
            <div class="flex flex-col gap-1">
              <h2 class="text-copy font-normal tracking-normal text-lilac">{{ group.title }}</h2>
              <ul class="flex flex-wrap gap-x-6">
                @for (item of group.items; track item.label) {
                  <li>
                    <a class="footer-link" [routerLink]="item.path" [fragment]="item.fragment">{{
                      item.label
                    }}</a>
                  </li>
                }
              </ul>
            </div>
          }
        </nav>

        <!-- The space below, or on the right, is for the chat button. -->
        <div class="flex flex-wrap items-center gap-x-6 pt-2 pb-20 sm:pr-[170px] sm:pb-2">
          <address class="contents not-italic">
            @for (contact of contacts; track contact.href) {
              <a class="footer-link gap-2" [href]="contact.href">
                <app-icon class="scale-[0.85]" [name]="contact.icon" />{{ contact.label }}
              </a>
            }
          </address>
          <a class="footer-link" routerLink="/privacy">Privacy</a>
          <button
            type="button"
            class="footer-link cursor-pointer gap-1"
            aria-controls="more-links"
            [attr.aria-expanded]="open()"
            (click)="toggle()"
          >
            More<app-icon
              class="transition-transform"
              [class.rotate-180]="!open()"
              name="keyboard_arrow_down"
            />
          </button>
          <span class="py-2 lg:ml-auto">{{ site.address }}</span>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly nav = FOOTER_NAV;
  protected readonly open = signal(false);
  protected readonly contacts: readonly Contact[] = [
    { href: SITE.whatsApp, icon: 'whatsapp', label: 'WhatsApp' },
    { href: `mailto:${SITE.email}`, icon: 'mail', label: SITE.email },
    { href: SITE.linkedIn, icon: 'linkedin', label: 'LinkedIn' },
  ];

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationStart),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.open.set(false));
  }

  protected toggle(): void {
    this.open.update((open) => !open);
  }
}
