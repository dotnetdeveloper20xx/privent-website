import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ARTICLES } from '../../content/articles';
import { ArticleCards } from '../../ui/article-cards';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { Newsletter } from './newsletter';

const ALL = 'All articles';

@Component({
  selector: 'app-blog',
  imports: [ArticleCards, Icon, Newsletter, PageIntro, RouterLink],
  templateUrl: './blog.html',
})
export class Blog {
  protected readonly topics = [ALL, ...new Set(ARTICLES.map(({ topic }) => topic))];
  protected readonly topic = signal(ALL);
  protected readonly featured = computed(() => (this.topic() === ALL ? ARTICLES[0] : undefined));
  protected readonly articles = computed(() =>
    this.topic() === ALL
      ? ARTICLES.slice(1)
      : ARTICLES.filter(({ topic }) => topic === this.topic()),
  );
}
