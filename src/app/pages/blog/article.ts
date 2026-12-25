import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article, ARTICLES, BYLINE } from '../../content/articles';
import { servicePage } from '../../content/service-pages';
import { ArticleCards } from '../../ui/article-cards';
import { DataTable } from '../../ui/data-table';
import { Icon } from '../../ui/icon';
import { SectionHeading } from '../../ui/section-heading';

@Component({
  selector: 'app-article',
  imports: [ArticleCards, DataTable, Icon, RouterLink, SectionHeading],
  templateUrl: './article.html',
})
export class ArticlePage {
  readonly article = input.required<Article>();

  protected readonly byline = BYLINE;
  /** The service that helps with the subject of the article. */
  protected readonly service = computed(() => servicePage(this.article().services[0]));
  /** Headings of the article, linked from the side of the page. */
  protected readonly parts = computed(() =>
    this.article().blocks.flatMap((block, index) =>
      block.kind === 'heading' ? [{ id: `part-${index}`, text: block.text }] : [],
    ),
  );
  protected readonly sources = computed(() =>
    this.article().sources.map((source) => ({
      ...source,
      site: new URL(source.url).hostname.replace(/^www\./, ''),
    })),
  );
  /** Articles that follow this one in the list, starting again from the top. */
  protected readonly others = computed(() => {
    const position = ARTICLES.findIndex(({ slug }) => slug === this.article().slug);
    return [...ARTICLES.slice(position + 1), ...ARTICLES.slice(0, position)].slice(0, 3);
  });
}
