import { Component, computed, effect, ElementRef, inject, input, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TOPICS } from '../../content/articles';
import { ArticleSearch } from '../../core/article-search';
import { Sketch } from '../../ui/sketch';
import { ArticleIndex } from './article-index';
import { ArticleList } from './article-list';
import { AskExperts } from './ask-experts';
import { BlogMenu } from './blog-menu';
import { Newsletter } from './newsletter';

@Component({
  selector: 'app-blog',
  imports: [AskExperts, ArticleIndex, ArticleList, BlogMenu, Newsletter, RouterLink, Sketch],
  templateUrl: './blog.html',
  host: { class: 'blog block' },
})
export class Blog {
  /** Slug of the chosen topic, from the address. */
  readonly topic = input<string>();
  /** Words to look for, from the address. */
  readonly find = input<string>();

  private readonly articleSearch = inject(ArticleSearch);
  private readonly library = viewChild.required<ElementRef<HTMLElement>>('library');

  protected readonly chosen = computed(() => TOPICS.find(({ slug }) => slug === this.topic()));
  protected readonly search = computed(() => this.find() ?? '');
  protected readonly found = computed(() => this.articleSearch.find(this.search()));
  /** What was found, in the chosen topic only. */
  protected readonly results = computed(() =>
    this.found().filter(({ topic }) => !this.chosen() || topic === this.chosen()?.name),
  );
  protected readonly groups = computed(() =>
    TOPICS.map((topic) => ({
      ...topic,
      articles: this.results().filter((article) => article.topic === topic.name),
    })).filter(({ articles }) => articles.length),
  );
  protected readonly summary = computed(() => {
    const count = this.results().length;
    const articles = `${count || 'No'} ${count === 1 ? 'article' : 'articles'}`;
    const place = this.chosen() ? ` in ${this.chosen()?.name}` : '';
    return this.search().trim()
      ? `${articles} for “${this.search().trim()}”${place}`
      : articles + place;
  });

  constructor() {
    effect(() => {
      if (this.search().trim()) {
        void this.articleSearch.load();
      }
    });

    // A new choice is read from its first article, also when it is made further down the page.
    let first = true;
    effect(() => {
      this.chosen();
      this.search();
      const element = this.library().nativeElement;
      if (!first && element.getBoundingClientRect().top < 0) {
        element.scrollIntoView();
      }
      first = false;
    });
  }
}
