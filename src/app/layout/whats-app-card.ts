import {
  afterRenderEffect,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { SITE } from '../core/site';
import { WhatsApp, whatsAppApp, whatsAppPage } from '../core/whats-app';
import { Icon } from '../ui/icon';

/** Every way to reach us by phone: the app, our number, and WhatsApp in a browser. */
@Component({
  selector: 'app-whats-app-card',
  imports: [Icon, MatButton, RouterLink],
  template: `
    <dialog
      #dialog
      closedby="any"
      aria-labelledby="whatsapp-title"
      class="m-auto w-[min(27.5rem,calc(100vw-1.5rem))] rounded-panel border border-line bg-white p-0 text-navy shadow-[0_24px_70px_rgb(24_35_93/0.35)] backdrop:bg-navy/50"
      (close)="closed()"
    >
      <div class="flex flex-col gap-4 p-[clamp(1.125rem,2.4vw,1.75rem)]">
        <div class="flex items-start justify-between gap-3">
          <span
            class="grid size-12 shrink-0 place-items-center rounded-control bg-wash-green text-navy"
          >
            <app-icon name="whatsapp" />
          </span>
          <button
            type="button"
            class="grid size-11 cursor-pointer place-items-center rounded-full text-muted hover:bg-canvas"
            aria-label="Close"
            (click)="dialog.close()"
          >
            <app-icon name="close" />
          </button>
        </div>
        <h2 id="whatsapp-title" class="text-[1.4375rem] leading-tight">Message us on WhatsApp</h2>
        <p class="text-body">Open the app here, or use our number on any phone.</p>
        <p class="rounded-control bg-canvas px-4 py-3 text-center text-[1.625rem] font-bold">
          {{ site.phone }}
        </p>
        <a matButton="filled" autofocus [href]="app()">Open WhatsApp</a>
        <div class="flex flex-wrap items-center gap-3">
          <button type="button" class="text-link cursor-pointer" (click)="copy()">
            Copy the number
          </button>
          <a class="text-link" [href]="call">Call us</a>
          <span role="status" class="font-semibold text-ok">{{ copied() ? 'Copied' : '' }}</span>
        </div>
        <a
          class="self-start font-semibold text-brand underline underline-offset-4"
          target="_blank"
          rel="noopener"
          [href]="page()"
          >Use WhatsApp in your browser<span class="sr-only"> (opens in a new tab)</span></a
        >
        <p class="border-t border-line pt-4 text-body">
          Rather talk face to face?
          <a
            class="font-semibold text-brand underline underline-offset-4"
            routerLink="/video-call"
            (click)="dialog.close()"
            >Request a video call</a
          >
        </p>
      </div>
    </dialog>
  `,
})
export class WhatsAppCard {
  private readonly whatsApp = inject(WhatsApp);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly site = SITE;
  protected readonly call = `tel:${SITE.phone.replaceAll(' ', '')}`;
  protected readonly app = computed(() => whatsAppApp(this.whatsApp.message()));
  protected readonly page = computed(() => whatsAppPage(this.whatsApp.message()));
  protected readonly copied = signal(false);

  constructor() {
    // As a modal dialog, the browser keeps the focus inside and gives it back afterwards.
    afterRenderEffect(() => {
      if (this.whatsApp.open()) {
        this.dialog().nativeElement.showModal();
      }
    });
  }

  protected async copy(): Promise<void> {
    await navigator.clipboard.writeText(SITE.phone);
    this.copied.set(true);
  }

  protected closed(): void {
    this.copied.set(false);
    this.whatsApp.close();
  }
}
