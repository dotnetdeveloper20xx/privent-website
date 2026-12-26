import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOOTER_NAV, SITE } from '../core/site';
import { Icon } from '../ui/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon, RouterLink],
  template: `
    <footer class="navy-field mt-[clamp(28px,4.4vw,64px)] text-on-navy">
      <div
        class="wrap grid gap-x-12 gap-y-10 py-[clamp(40px,5vw,72px)] nav:grid-cols-[minmax(0,1.5fr)_minmax(0,2fr)]"
      >
        <div class="flex flex-col items-start gap-6">
          <a class="flex items-center gap-3 text-[24px] font-bold text-white" routerLink="/">
            <span
              aria-hidden="true"
              class="grid size-12 place-items-center rounded-control bg-white text-navy"
              >P</span
            >
            {{ site.name }}
          </a>
          <p
            class="max-w-[30ch] text-[clamp(21px,2vw,26px)] leading-[1.35] font-semibold text-white"
          >
            Idira and CyberArk experts for organisations that cannot afford to get access wrong.
          </p>
          <address class="flex flex-wrap gap-3 not-italic">
            <a class="text-link-dark" [href]="'mailto:' + site.email"
              ><app-icon name="mail" />{{ site.email }}</a
            >
            <a class="text-link-dark" [href]="site.phoneHref"
              ><app-icon name="call" />{{ site.phone }}</a
            >
            <a class="text-link-dark" [href]="site.whatsApp"
              ><app-icon name="whatsapp" />Message us on WhatsApp</a
            >
            <a class="text-link-dark" [href]="site.linkedIn"
              ><app-icon name="linkedin" />PRiVENT on LinkedIn</a
            >
          </address>
        </div>

        <nav
          aria-label="Footer"
          class="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-[1.5fr_1fr_1.1fr]"
        >
          @for (group of nav; track group.title) {
            <div>
              <h2 class="mb-2.5 text-copy tracking-normal text-lilac">{{ group.title }}</h2>
              <ul>
                @for (item of group.items; track item.label) {
                  <li>
                    <a
                      class="inline-flex min-h-10 items-center py-1 leading-snug font-medium text-white underline-offset-4 hover:underline"
                      [routerLink]="item.path"
                      [fragment]="item.fragment"
                      >{{ item.label }}</a
                    >
                  </li>
                }
              </ul>
            </div>
          }
        </nav>
      </div>

      <div class="border-t border-white/15">
        <div class="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5">
          <p>{{ site.address }}</p>
          <p>Working across the UK and Europe</p>
          <a
            class="inline-flex min-h-10 items-center text-white underline underline-offset-4 hover:no-underline"
            routerLink="/privacy"
            >Privacy</a
          >
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly nav = FOOTER_NAV;
}
