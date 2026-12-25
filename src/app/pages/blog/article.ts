import { Component, computed, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { Article, ARTICLES } from '../../content/articles';
import { ArticleCards } from '../../ui/article-cards';
import { Copy } from '../../ui/copy';
import { Icon } from '../../ui/icon';
import { SectionHeading } from '../../ui/section-heading';

@Component({
  selector: 'app-article',
  imports: [ArticleCards, Copy, Icon, MatButton, RouterLink, SectionHeading],
  templateUrl: './article.html',
})
export class ArticlePage {
  readonly article = input.required<Article>();
  protected readonly others = computed(() =>
    ARTICLES.filter(({ slug }) => slug !== this.article().slug).slice(0, 3),
  );
}
