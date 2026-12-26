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
          class="card group relative flex gap-4 p-4! lg:last:odd:col-span-2 transition-[background-color,translate] hover:-translate-y-0.5 hover:bg-(--wash)"
          [style.--wash]="'var(--color-' + topicOf(article).wash + ')'"
        >
          <svg
            viewBox="0 0 240 160"
            class="sketch h-auto w-[104px] shrink-0 self-start sm:w-[150px]"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <g filter="url(#pencil)" [appDoodle]="article.doodle" />
          </svg>
          <div class="flex min-w-0 flex-1 flex-col gap-1">
            <h3 class="text-[19px] leading-[1.3]">
              <a
                class="underline-offset-4 group-hover:underline after:absolute after:inset-0"
                [routerLink]="['/blog', article.slug]"
                >{{ article.title }}</a
              >
            </h3>
            <p class="text-[15px] leading-normal text-muted max-sm:sr-only">
              {{ article.summary }}
            </p>
            <p class="text-[15px] text-muted">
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
