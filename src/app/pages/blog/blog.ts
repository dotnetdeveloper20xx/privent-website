import { Component, computed, signal } from '@angular/core';
import { ARTICLES, TOPICS } from '../../content/articles';
import { ArticleCards } from '../../ui/article-cards';
import { PageIntro } from '../../ui/page-intro';
import { FeaturedArticle } from './featured-article';
import { Newsletter } from './newsletter';

const ALL = 'All articles';
/** How many articles are shown large. */
const LARGE = 2;

@Component({
  selector: 'app-blog',
  imports: [ArticleCards, FeaturedArticle, Newsletter, PageIntro],
  templateUrl: './blog.html',
})
export class Blog {
  protected readonly topics = [ALL, ...TOPICS.map(({ name }) => name)];
  protected readonly topic = signal(ALL);
  private readonly chosen = computed(() =>
    ARTICLES.filter(({ topic }) => this.topic() === ALL || topic === this.topic()),
  );
  protected readonly featured = computed(() => this.chosen().slice(0, LARGE));
  /** The articles that are not shown large, under the name of their topic. */
  protected readonly groups = computed(() => {
    const rest = this.chosen().slice(LARGE);
    return TOPICS.map((topic) => ({
      ...topic,
      articles: rest.filter((article) => article.topic === topic.name),
    })).filter(({ articles }) => articles.length);
  });
}
