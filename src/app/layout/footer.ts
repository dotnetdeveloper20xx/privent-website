import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BotFace } from '../chat/bot-face';
import { ChatWindow } from '../chat/chat-window';
import { FOOTER_NAV, SITE } from '../core/site';
import { Icon } from '../ui/icon';
import { IconName } from '../ui/icons';
import { WhatsAppButton } from '../ui/whats-app-button';
import { Logo } from './logo';

interface Contact {
  readonly href: string;
  readonly icon: IconName;
  readonly label: string;
  /** Background of the icon. */
  readonly colour: string;
  readonly newTab?: true;
}

@Component({
  selector: 'app-footer',
  imports: [BotFace, Icon, Logo, RouterLink, WhatsAppButton],
  template: `
    <footer
      class="footer-field mt-[clamp(1.25rem,3vw,2.5rem)] rounded-t-[clamp(24px,3vw,40px)] text-on-navy"
    >
      <div
        class="wrap grid gap-x-12 gap-y-8 pt-[clamp(1.75rem,3.4vw,2.75rem)] pb-7 md:max-nav:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] nav:grid-cols-[minmax(0,1.1fr)_minmax(0,1.25fr)_18.75rem]"
      >
        <div class="flex flex-col items-start gap-5">
          <app-logo onDark />
          <p
            class="max-w-[34ch] text-[clamp(1.125rem,1.6vw,1.3125rem)] leading-[1.45] font-medium text-white"
          >
            We design, upgrade and support privileged access for some of the UK’s most respected
            organisations.
          </p>
        </div>

        <nav aria-label="Footer" class="grid grid-cols-[1fr_1.35fr] gap-x-6">
          @for (group of nav; track group.title) {
            <div>
              <h2 class="mb-1.5 text-copy tracking-normal text-lilac">{{ group.title }}</h2>
              <ul>
                @for (item of group.items; track item.label) {
                  <li>
                    <a
                      class="inline-flex min-h-8 items-center leading-snug font-medium text-white underline-offset-4 hover:underline"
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

        <div
          class="flex flex-col gap-1 self-start rounded-card bg-white p-4 text-navy md:max-nav:col-span-2"
        >
          <button
            #bot
            type="button"
            class="mb-2 flex cursor-pointer items-center gap-3 rounded-control bg-brand px-3 py-2.5 text-left text-white transition-colors hover:bg-navy"
            [attr.aria-expanded]="chat.open()"
            (click)="chat.show(bot)"
          >
            <app-bot-face class="size-10 shrink-0" />
            <span class="flex flex-col leading-snug">
              <strong class="text-[1.0625rem]">Ask our bot</strong>
              <span class="text-[0.9375rem]">Automatic answers, day or night</span>
            </span>
          </button>
          <h2 class="px-1.5 pb-1 text-h3 tracking-normal">Talk to a specialist</h2>
          <address class="grid gap-x-4 not-italic md:max-nav:grid-cols-2">
            <button
              class="cursor-pointer flex min-h-13 items-center gap-3 rounded-control px-1.5 font-semibold transition-colors hover:bg-canvas"
              appWhatsApp
            >
              <span
                class="grid size-10 shrink-0 place-items-center rounded-control bg-wash-green text-navy"
              >
                <app-icon name="whatsapp" />
              </span>
              WhatsApp
            </button>
            <a
              class="flex min-h-13 items-center gap-3 rounded-control px-1.5 font-semibold transition-colors hover:bg-canvas"
              routerLink="/video-call"
            >
              <span
                class="grid size-10 shrink-0 place-items-center rounded-control bg-wash-lilac text-navy"
              >
                <app-icon name="videocam" />
              </span>
              Request a video call
            </a>
            @for (contact of contacts; track contact.href) {
              <a
                class="flex min-h-13 items-center gap-3 rounded-control px-1.5 font-semibold transition-colors hover:bg-canvas"
                [href]="contact.href"
                [target]="contact.newTab ? '_blank' : '_self'"
              >
                <span
                  class="grid size-10 shrink-0 place-items-center rounded-control text-navy"
                  [class]="contact.colour"
                >
                  <app-icon [name]="contact.icon" />
                </span>
                {{ contact.label }}
                @if (contact.newTab) {
                  <span class="sr-only">(opens in a new tab)</span>
                }
              </a>
            }
          </address>
        </div>
      </div>

      <!-- The space below, or on the right, is for the chat button. -->
      <div class="wrap">
        <div
          class="flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-white/20 pt-3 pb-20 sm:pr-[10.625rem] sm:pb-5"
        >
          <p>{{ site.address }}</p>
          <a
            class="inline-flex min-h-8 items-center text-white underline-offset-4 hover:underline"
            routerLink="/privacy"
            >Privacy</a
          >
          <a
            class="inline-flex min-h-8 items-center text-white underline-offset-4 hover:underline"
            routerLink="/about"
            >About us</a
          >
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly chat = inject(ChatWindow);
  protected readonly site = SITE;
  protected readonly nav = FOOTER_NAV;
  protected readonly contacts: readonly Contact[] = [
    { href: `mailto:${SITE.email}`, icon: 'mail', label: SITE.email, colour: 'bg-wash-yellow' },
    {
      href: SITE.linkedIn,
      icon: 'linkedin',
      label: 'LinkedIn',
      colour: 'bg-wash-blue',
      newTab: true,
    },
  ];
}
