import { booleanAttribute, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleSummary, topicOf } from '../../content/articles';
import { Doodle } from '../../ui/doodle';

/** Articles as cards, each with the drawing that belongs to it. */
@Component({
  selector: 'app-article-list',
  imports: [Doodle, RouterLink],
  template: `
    <ul class="grid gap-4 lg:grid-cols-2">
      @for (article of articles(); track article.slug) {
        <li
          class="group relative flex gap-4 rounded-card border border-line bg-white p-3 transition-[border-color,box-shadow,translate] hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_12px_28px_rgb(24_35_93/0.1)] lg:last:odd:col-span-2"
          [style.--wash]="'var(--color-' + topicOf(article).wash + ')'"
        >
          <span
            aria-hidden="true"
            class="grid w-[6.5rem] shrink-0 place-items-center self-stretch rounded-control bg-(--wash)/55 p-2 sm:w-[9.25rem]"
          >
            <svg
              viewBox="0 0 240 160"
              class="sketch h-auto w-full"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <g [appDoodle]="article.doodle" />
            </svg>
          </span>
          <div class="flex min-w-0 flex-1 flex-col gap-1 py-1.5">
            <p class="text-[0.9375rem] leading-snug font-semibold text-brand">{{ article.when }}</p>
            <h3 class="text-[1.1875rem] leading-[1.3]">
              <a
                class="underline-offset-4 group-hover:text-brand after:absolute after:inset-0"
                [routerLink]="['/blog', article.slug]"
                >{{ article.title }}</a
              >
            </h3>
            <p class="text-copy leading-normal text-body max-sm:sr-only">
              {{ article.summary }}
            </p>
            <p class="mt-auto pt-1 text-[0.9375rem] text-muted">
              @if (topicShown()) {
                {{ article.topic }},
              }
              {{ article.minutes }} min read
            </p>
          </div>
        </li>
      }
    </ul>
  `,
  host: { class: 'block' },
})
export class ArticleList {
  readonly articles = input.required<readonly ArticleSummary[]>();
  readonly topicShown = input(false, { transform: booleanAttribute });
  protected readonly topicOf = topicOf;
}
