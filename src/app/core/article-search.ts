import { Service, signal } from '@angular/core';
import { ArticleBlock, ArticleSummary, ARTICLES, loadArticle } from '../content/articles';

/** Finds articles by the words in them. */
@Service()
export class ArticleSearch {
  /** The words of each article: its title and summary, then its whole text once that has loaded. */
  private readonly texts = signal(
    new Map(ARTICLES.map((article) => [article.slug, intro(article)])),
  );
  private loading?: Promise<void>;

  /** Articles with every word of the search in them, those with the words in the title first. */
  find(search: string): readonly ArticleSummary[] {
    const words = plain(search).trim().split(' ').filter(Boolean);
    const has = (text: string) => words.every((word) => text.includes(` ${word}`));
    const found = ARTICLES.filter(({ slug }) => has(this.texts().get(slug) ?? ''));
    const inTitle = found.filter(({ title }) => has(plain(title)));
    return words.length ? [...new Set([...inTitle, ...found])] : ARTICLES;
  }

  /** Loads the text of every article, so that a search looks further than the titles. */
  load(): Promise<void> {
    return (this.loading ??= this.loadTexts());
  }

  private async loadTexts(): Promise<void> {
    try {
      const articles = await Promise.all(ARTICLES.map(({ slug }) => loadArticle(slug)));
      this.texts.set(
        new Map(
          articles.map((article) => [
            article.slug,
            intro(article) + plain(article.blocks.flatMap(wording).join(' ')),
          ]),
        ),
      );
    } catch {
      // The titles and summaries can still be searched. The next search tries again.
      this.loading = undefined;
    }
  }
}

function intro({ title, summary, topic, when }: ArticleSummary): string {
  return plain(`${title} ${summary} ${topic} ${when}`);
}

function wording(block: ArticleBlock): readonly string[] {
  switch (block.kind) {
    case 'list':
      return block.items;
    case 'table':
      return [block.caption, ...block.head, ...block.rows.flat()];
    case 'steps':
      return block.items.flatMap(({ title, text }) => [title, text]);
    case 'diagram':
      return [
        block.caption,
        ...block.boxes.flatMap(({ name, text }) => [name, text]),
        ...block.arrows.map(({ text }) => text),
      ];
    case 'article':
      return [];
    default:
      return [block.text];
  }
}

/** Lower case words with one space before each. Keeps the dot in a version number such as 15.2. */
function plain(text: string): string {
  return ` ${text.toLowerCase()} `.replace(/\.(?!\d)|[^\p{L}\p{N}.]+/gu, ' ').replace(/ +/g, ' ');
}
