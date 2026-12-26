import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article, ARTICLES, BYLINE, topicOf } from '../../content/articles';
import { servicePage } from '../../content/service-pages';
import { DataTable } from '../../ui/data-table';
import { Icon } from '../../ui/icon';
import { PencilFilter } from '../../ui/pencil-filter';
import { Sketch } from '../../ui/sketch';
import { ArticleContents } from './article-contents';
import { ArticleList } from './article-list';
import { BlogMenu } from './blog-menu';

@Component({
  selector: 'app-article',
  imports: [
    ArticleContents,
    ArticleList,
    BlogMenu,
    DataTable,
    Icon,
    PencilFilter,
    RouterLink,
    Sketch,
  ],
  templateUrl: './article.html',
  host: { class: 'paper block' },
})
export class ArticlePage {
  readonly article = input.required<Article>();

  protected readonly byline = BYLINE;
  protected readonly topic = computed(() => topicOf(this.article()));
  /** The two drawn people take turns. */
  protected readonly person = computed(() =>
    ARTICLES.findIndex(({ slug }) => slug === this.article().slug) % 2 ? 'one' : 'two',
  );
  /** The service that helps with the subject of the article. */
  protected readonly service = computed(() => servicePage(this.article().services[0]));
  /** Headings of the article, listed in its contents. */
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
  /** Articles that follow this one in the list, those on the same topic first. */
  protected readonly others = computed(() => {
    const { slug, topic } = this.article();
    const position = ARTICLES.findIndex((article) => article.slug === slug);
    const following = [...ARTICLES.slice(position + 1), ...ARTICLES.slice(0, position)];
    const related = following.filter((article) => article.topic === topic);
    return [...new Set([...related, ...following])].slice(0, 2);
  });
}
