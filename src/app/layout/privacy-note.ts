import { afterNextRender, Component, DOCUMENT, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

const KEY = 'privacy-note-closed';

/**
 * A small note in the corner. The website sets no tracking cookies, so there is nothing to accept or
 * refuse. If that changes, this note must offer a real choice before anything is stored.
 */
@Component({
  selector: 'app-privacy-note',
  imports: [RouterLink],
  template: `
    @if (visible()) {
      <section
        aria-label="Privacy"
        class="fixed bottom-4 left-4 z-10 flex max-w-[calc(100vw-110px)] animate-[appear_400ms_ease-out] items-center gap-x-3 rounded-control border border-line bg-white py-1 pr-1.5 pl-4 text-[15px] shadow-[0_10px_30px_rgb(24_35_93/0.14)]"
      >
        <p class="py-1.5">
          No tracking cookies here.
          <a class="quiet-link" routerLink="/privacy">Privacy</a>
        </p>
        <button
          type="button"
          class="min-h-10 cursor-pointer rounded-control px-3.5 font-semibold text-brand hover:bg-tint"
          (click)="close()"
        >
          OK
        </button>
      </section>
    }
  `,
})
export class PrivacyNote {
  private readonly window = inject(DOCUMENT).defaultView;
  protected readonly visible = signal(false);

  constructor() {
    afterNextRender(() => this.visible.set(!this.closedBefore()));
  }

  protected close(): void {
    this.visible.set(false);
    try {
      this.window?.localStorage.setItem(KEY, 'yes');
    } catch {
      // Storage is switched off, so the note returns on the next visit.
    }
  }

  private closedBefore(): boolean {
    try {
      return this.window?.localStorage.getItem(KEY) === 'yes';
    } catch {
      return false;
    }
  }
}
