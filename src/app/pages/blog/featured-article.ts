import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleSummary } from '../../content/articles';
import { Icon } from '../../ui/icon';
import { Scene } from '../../ui/scene';

/** One article across the whole page, with a drawing beside it. */
@Component({
  selector: 'app-featured-article',
  imports: [Icon, RouterLink, Scene],
  template: `
    <article class="card grid items-center gap-x-10 gap-y-6 p-5! nav:grid-cols-2">
      <div
        class="navy-field grid place-items-center rounded-control p-[clamp(20px,2.6vw,36px)]"
        [class.nav:order-last]="flipped()"
      >
        <app-scene class="w-full max-w-[380px]" [name]="article().scene" />
      </div>
      <div class="flex flex-col items-start gap-4 p-[clamp(0px,1.4vw,20px)]">
        <p class="text-muted">{{ article().topic }}, {{ article().minutes }} min read</p>
        <h3 class="text-h2 tracking-[-0.015em]">
          <a class="hover:text-brand" [routerLink]="['/blog', article().slug]">{{
            article().title
          }}</a>
        </h3>
        <p class="text-lead text-muted">{{ article().summary }}</p>
        <a
          class="text-link"
          [routerLink]="['/blog', article().slug]"
          [attr.aria-label]="'Read the article: ' + article().title"
          >Read the article<app-icon name="arrow_forward"
        /></a>
      </div>
    </article>
  `,
})
export class FeaturedArticle {
  readonly article = input.required<ArticleSummary>();
  /** Puts the drawing on the right, so two in a row do not look the same. */
  readonly flipped = input(false);
}
