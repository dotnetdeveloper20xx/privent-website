import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleSummary } from '../content/articles';
import { Icon } from './icon';

@Component({
  selector: 'app-article-cards',
  imports: [RouterLink, Icon],
  template: `
    @for (article of articles(); track article.slug) {
      <article
        class="card group relative flex flex-col gap-3 transition-[border-color,box-shadow] hover:border-brand hover:shadow-[0_8px_24px_rgb(24_35_93/0.08)]"
      >
        <p class="text-muted">{{ article.topic }}, {{ article.minutes }} min read</p>
        <h3 class="text-[21px] leading-[1.3]">
          <a
            class="after:absolute after:inset-0 after:rounded-card"
            [routerLink]="['/blog', article.slug]"
            >{{ article.title }}</a
          >
        </h3>
        <p class="text-muted">{{ article.summary }}</p>
        <span
          aria-hidden="true"
          class="mt-auto inline-flex items-center gap-2 pt-2 font-semibold text-brand"
          >Read the article<app-icon
            class="transition-transform group-hover:translate-x-1"
            name="arrow_forward"
        /></span>
      </article>
    }
  `,
  host: { class: 'fit-grid gap-6 [--fit:300px]' },
})
export class ArticleCards {
  readonly articles = input.required<readonly ArticleSummary[]>();
}
