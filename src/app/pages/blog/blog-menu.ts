import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ArticleSummary, ARTICLES, TOPICS } from '../../content/articles';
import { Icon } from '../../ui/icon';

const ALL = {
  slug: undefined,
  name: 'All articles',
  icon: 'menu_book',
  wash: 'wash-pink',
} as const;

/** Search and topics, beside the list of articles and beside each article. */
@Component({
  selector: 'app-blog-menu',
  imports: [Icon, RouterLink],
  templateUrl: './blog-menu.html',
  host: { class: 'card flex flex-col gap-3 p-3!' },
})
export class BlogMenu {
  /** Slug of the topic on the page. */
  readonly topic = input<string>();
  /** The article on the page. Its topic opens to show the articles beside it. */
  readonly article = input<ArticleSummary>();
  readonly search = input('');
  /** The articles that are counted beside the topics. */
  readonly found = input<readonly ArticleSummary[]>(ARTICLES);

  private readonly router = inject(Router);
  /** Whether the topics are open on a phone. */
  protected readonly open = signal(false);
  protected readonly topics = computed(() =>
    [ALL, ...TOPICS].map((topic) => {
      const isIn = (article: ArticleSummary) => topic === ALL || article.topic === topic.name;
      const current = topic.slug === this.topic();
      return {
        ...topic,
        current,
        count: this.found().filter(isIn).length,
        articles: current && this.article() ? ARTICLES.filter(isIn) : [],
      };
    }),
  );
  protected readonly chosen = computed(() => this.topics().find(({ current }) => current) ?? ALL);

  /** The list follows each letter. From an article, the search opens the list when it is sent. */
  protected typed(search: string): void {
    if (!this.article()) {
      this.find(search);
    }
  }

  protected find(search: string): void {
    void this.router.navigate(['/blog'], {
      queryParams: { find: search || undefined },
      ...(this.article() ? {} : { replaceUrl: true, scroll: 'manual' }),
    });
  }
}
