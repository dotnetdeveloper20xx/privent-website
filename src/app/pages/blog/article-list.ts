import { booleanAttribute, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleSummary } from '../../content/articles';
import { Icon } from '../../ui/icon';
import { Scene } from '../../ui/scene';

/** Articles under each other in one card, each with its drawing. */
@Component({
  selector: 'app-article-list',
  imports: [Icon, RouterLink, Scene],
  template: `
    <ul class="card divide-y divide-line p-0!">
      @for (article of articles(); track article.slug) {
        <li
          class="group relative flex items-center gap-5 p-4 transition-colors first:rounded-t-card last:rounded-b-card hover:bg-tint sm:pr-6"
        >
          <div
            class="navy-field hidden w-[112px] shrink-0 self-start rounded-control p-2 sm:block lg:w-[148px] lg:px-4"
          >
            <app-scene [name]="article.scene" />
          </div>
          <div class="flex min-w-0 flex-1 flex-col gap-1.5">
            <h3 class="text-[20px] leading-[1.3]">
              <a
                class="after:absolute after:inset-0 after:rounded-card group-hover:text-brand"
                [routerLink]="['/blog', article.slug]"
                >{{ article.title }}</a
              >
            </h3>
            <p class="max-w-[68ch] text-muted">{{ article.summary }}</p>
            <p class="text-[15px] text-muted">
              @if (topicShown()) {
                {{ article.topic }},
              }
              {{ article.minutes }} min read
            </p>
          </div>
          <app-icon
            class="text-brand transition-transform group-hover:translate-x-1 max-lg:hidden"
            name="arrow_forward"
          />
        </li>
      }
    </ul>
  `,
  host: { class: 'block' },
})
export class ArticleList {
  readonly articles = input.required<readonly ArticleSummary[]>();
  readonly topicShown = input(false, { transform: booleanAttribute });
}
