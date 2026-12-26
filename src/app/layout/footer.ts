import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOOTER_NAV, SITE } from '../core/site';
import { Icon } from '../ui/icon';
import { IconName } from '../ui/icons';
import { Logo } from './logo';

@Component({
  selector: 'app-footer',
  imports: [Icon, Logo, RouterLink],
  template: `
    <footer class="mt-[clamp(20px,3vw,40px)] bg-ink text-[15px] text-on-navy">
      <div class="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-5 pb-3">
        <app-logo />
        <address class="flex flex-wrap gap-x-6 gap-y-1 font-semibold not-italic">
          @for (contact of contacts; track contact.href) {
            <a
              class="inline-flex min-h-9 items-center gap-2 text-white underline-offset-4 hover:underline"
              [href]="contact.href"
              ><app-icon [name]="contact.icon" />{{ contact.label }}</a
            >
          }
        </address>
      </div>
      <!-- The space on the right is for the chat button. -->
      <div
        class="wrap flex flex-wrap items-center gap-x-6 gap-y-1 pb-10 max-sm:pr-20 sm:pr-[170px] sm:pb-5"
      >
        <nav aria-label="Footer">
          <ul class="flex flex-wrap gap-x-5">
            @for (item of nav; track item.label) {
              <li>
                <a
                  class="inline-flex min-h-8 items-center underline-offset-4 hover:underline"
                  [routerLink]="item.path"
                  [fragment]="item.fragment"
                  >{{ item.label }}</a
                >
              </li>
            }
          </ul>
        </nav>
        <p>{{ site.address }}</p>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly nav = FOOTER_NAV;
  protected readonly contacts: readonly { href: string; icon: IconName; label: string }[] = [
    { href: `mailto:${SITE.email}`, icon: 'mail', label: SITE.email },
    { href: SITE.whatsApp, icon: 'whatsapp', label: 'WhatsApp' },
    { href: SITE.linkedIn, icon: 'linkedin', label: 'LinkedIn' },
  ];
}
