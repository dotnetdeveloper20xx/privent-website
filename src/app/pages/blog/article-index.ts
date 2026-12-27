import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ARTICLES, TOPICS } from '../../content/articles';
import { Icon } from '../../ui/icon';

/**
 * The whole blog at a glance: a card for each topic, with its articles and when to read them.
 * The first topic has the full width.
 */
@Component({
  selector: 'app-article-index',
  imports: [Icon, RouterLink],
  template: `
    @for (topic of topics; track topic.slug) {
      <section
        class="group/topic mb-4 break-inside-avoid overflow-hidden first:[column-span:all] rounded-card border border-line bg-white"
        [attr.aria-labelledby]="'topic-' + topic.slug"
        [style.--wash]="'var(--color-' + topic.wash + ')'"
      >
        <h2
          class="flex items-center gap-3 bg-(--wash) px-5 py-3.5 text-[1.3125rem] leading-tight"
          [id]="'topic-' + topic.slug"
        >
          <app-icon class="text-brand" [name]="topic.icon" />{{ topic.name }}
        </h2>
        <ul class="gap-x-10 px-5 pb-2 lg:group-first/topic:grid lg:group-first/topic:grid-cols-2">
          @for (article of topic.articles; track article.slug) {
            <li
              class="group relative border-t border-line py-3 first:border-t-0 lg:group-first/topic:nth-2:border-t-0"
            >
              <p class="text-[0.9375rem] leading-snug text-muted">{{ article.when }}</p>
              <h3 class="text-[1.125rem] leading-snug">
                <a
                  class="underline-offset-4 group-hover:text-brand group-hover:underline after:absolute after:inset-0"
                  [routerLink]="['/blog', article.slug]"
                  >{{ article.title }}</a
                >
              </h3>
            </li>
          }
        </ul>
      </section>
    }
  `,
  host: { class: 'block gap-4 lg:columns-2' },
})
export class ArticleIndex {
  protected readonly topics = TOPICS.map((topic) => ({
    ...topic,
    articles: ARTICLES.filter((article) => article.topic === topic.name),
  }));
}
