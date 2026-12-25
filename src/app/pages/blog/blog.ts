import { Component, computed, signal } from '@angular/core';
import { ARTICLES } from '../../content/articles';
import { ArticleCards } from '../../ui/article-cards';
import { PageIntro } from '../../ui/page-intro';
import { FeaturedArticle } from './featured-article';
import { Newsletter } from './newsletter';

const ALL = 'All articles';

@Component({
  selector: 'app-blog',
  imports: [ArticleCards, FeaturedArticle, Newsletter, PageIntro],
  templateUrl: './blog.html',
})
export class Blog {
  protected readonly all = ALL;
  protected readonly topics = [ALL, ...new Set(ARTICLES.map(({ topic }) => topic))];
  protected readonly topic = signal(ALL);
  /** Shown large: the two newest, or everything on the chosen topic. */
  protected readonly featured = computed(() =>
    this.topic() === ALL
      ? ARTICLES.slice(0, 2)
      : ARTICLES.filter(({ topic }) => topic === this.topic()),
  );
  /** Shown as cards: all the others, or a few from other topics. */
  protected readonly more = computed(() => {
    const others = ARTICLES.filter((article) => !this.featured().includes(article));
    return this.topic() === ALL ? others : others.slice(0, 3);
  });
}
