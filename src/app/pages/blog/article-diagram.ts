import { Component, input } from '@angular/core';
import { ArticleBlock } from '../../content/articles';
import { Icon } from '../../ui/icon';

/** Boxes with named arrows between them: in a row on a wide page, below each other on a phone. */
@Component({
  selector: 'app-article-diagram',
  imports: [Icon],
  template: `
    <figure
      class="@container rounded-card [overflow-wrap:normal] bg-tint p-[clamp(1rem,2.2vw,1.75rem)]"
    >
      <figcaption class="mb-4 text-[1.1875rem] leading-snug font-semibold text-navy">
        {{ diagram().caption }}
      </figcaption>
      <ol class="flex flex-col items-stretch @2xl:flex-row">
        @for (box of diagram().boxes; track $index) {
          <li class="contents">
            <span
              class="flex min-w-0 flex-1 flex-col justify-center rounded-control border border-line bg-white px-3 py-3.5 text-center leading-snug"
            >
              <strong class="font-semibold text-navy">{{ box.name }}</strong>
              <span class="text-copy leading-snug text-muted">{{ box.text }}</span>
            </span>
            @if (diagram().arrows[$index]; as arrow) {
              <span
                class="flex items-center justify-center gap-2 px-2 py-2 text-center text-copy leading-tight font-semibold text-brand @2xl:max-w-28 @2xl:shrink-0 @2xl:flex-col @2xl:gap-0.5"
              >
                <span class="flex @max-2xl:order-last @max-2xl:rotate-90">
                  @if (arrow.both) {
                    <app-icon name="arrow_forward" class="rotate-180" />
                  }
                  <app-icon name="arrow_forward" />
                </span>
                {{ arrow.text }}
              </span>
            }
          </li>
        }
      </ol>
    </figure>
  `,
  host: { class: 'my-2 block' },
})
export class ArticleDiagram {
  readonly diagram = input.required<Extract<ArticleBlock, { kind: 'diagram' }>>();
}
