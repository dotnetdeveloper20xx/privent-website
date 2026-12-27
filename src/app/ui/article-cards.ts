import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleSummary, topicOf } from '../content/articles';
import { Doodle } from './doodle';
import { Icon } from './icon';

@Component({
  selector: 'app-article-cards',
  imports: [Doodle, Icon, RouterLink],
  template: `
    @for (article of articles(); track article.slug) {
      <article
        class="card group relative flex flex-col gap-3 transition-[border-color,box-shadow] hover:border-brand hover:shadow-[0_8px_24px_rgb(24_35_93/0.08)]"
        [style.--wash]="'var(--color-' + topicOf(article).wash + ')'"
      >
        <span
          aria-hidden="true"
          class="grid min-h-[9.375rem] flex-1 place-items-center rounded-control bg-(--wash)/55 p-3 max-sm:hidden"
        >
          <svg
            viewBox="0 0 240 160"
            class="sketch h-auto w-full max-w-[12.5rem]"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <g [appDoodle]="article.doodle" />
          </svg>
        </span>
        <p class="text-muted">{{ article.topic }}, {{ article.minutes }} min read</p>
        <h3 class="text-[1.3125rem] leading-[1.3]">
          <a
            class="after:absolute after:inset-0 after:rounded-card"
            [routerLink]="['/blog', article.slug]"
            >{{ article.title }}</a
          >
        </h3>
        <p class="text-muted">{{ article.summary }}</p>
        <span
          aria-hidden="true"
          class="inline-flex items-center gap-2 pt-2 font-semibold text-brand"
          >Read the article<app-icon
            class="transition-transform group-hover:translate-x-1"
            name="arrow_forward"
        /></span>
      </article>
    }
  `,
  host: { class: 'fit-grid gap-6 [--fit:18.75rem]' },
})
export class ArticleCards {
  readonly articles = input.required<readonly ArticleSummary[]>();
  protected readonly topicOf = topicOf;
}
