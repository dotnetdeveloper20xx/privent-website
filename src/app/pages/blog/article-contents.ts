import { afterRenderEffect, Component, DOCUMENT, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../ui/icon';

/** Headings of an article. Marks the one being read, and folds away when there is no room beside the text. */
@Component({
  selector: 'app-article-contents',
  imports: [Icon, RouterLink],
  template: `
    <button
      type="button"
      class="flex min-h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-card px-5 font-semibold text-brand xl:hidden"
      aria-controls="article-contents"
      [attr.aria-expanded]="open()"
      (click)="open.set(!open())"
    >
      In this article
      <app-icon [name]="open() ? 'close' : 'keyboard_arrow_down'" />
    </button>
    <nav
      id="article-contents"
      aria-label="In this article"
      class="px-5 pb-4 xl:block xl:p-0"
      [class.hidden]="!open()"
    >
      <p class="pb-2 font-bold max-xl:hidden">In this article</p>
      <ul class="border-l border-line">
        @for (part of parts(); track part.id) {
          <li>
            <a
              class="-ml-px block border-l-2 border-transparent py-2 pl-4 text-[15px] leading-snug text-muted hover:text-brand aria-[current=true]:border-brand aria-[current=true]:font-semibold aria-[current=true]:text-navy"
              [routerLink]="[]"
              [fragment]="part.id"
              [attr.aria-current]="part.id === reading() ? 'true' : null"
              (click)="open.set(false)"
              >{{ part.text }}</a
            >
          </li>
        }
      </ul>
    </nav>
  `,
  host: { class: 'max-xl:rounded-card max-xl:border max-xl:border-line max-xl:bg-white' },
})
export class ArticleContents {
  readonly parts = input.required<readonly { readonly id: string; readonly text: string }[]>();

  private readonly document = inject(DOCUMENT);
  protected readonly open = signal(false);
  /** The last heading that has passed the upper part of the window. */
  protected readonly reading = signal<string | undefined>(undefined);

  constructor() {
    afterRenderEffect((onCleanup) => {
      const headings = this.parts().flatMap(({ id }) => this.document.getElementById(id) ?? []);
      const update = () =>
        this.reading.set(
          headings.filter((heading) => heading.getBoundingClientRect().top < 160).at(-1)?.id,
        );
      update();
      this.document.addEventListener('scroll', update, { passive: true });
      onCleanup(() => this.document.removeEventListener('scroll', update));
    });
  }
}
