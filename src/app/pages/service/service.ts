import { Component, computed, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { ARTICLES } from '../../content/articles';
import { SERVICE_DETAILS } from '../../content/service-details';
import { BANKS_PAGE, ServicePage } from '../../content/service-pages';
import { ArticleCards } from '../../ui/article-cards';
import { ClosingPanel } from '../../ui/closing-panel';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { PointRows } from '../../ui/point-rows';
import { Section, SectionTabs } from '../../ui/section-tabs';
import { Exhibit } from './exhibit';

/** One service on its own page, in the order a buyer asks: what, how, what I get, what you need. */
@Component({
  selector: 'app-service',
  imports: [
    ClosingPanel,
    ArticleCards,
    Exhibit,
    Icon,
    MatButton,
    PageIntro,
    PointRows,
    RouterLink,
    Section,
    SectionTabs,
  ],
  templateUrl: './service.html',
})
export class Service {
  readonly service = input.required<ServicePage>();

  protected readonly detail = computed(() => SERVICE_DETAILS[this.service().slug]);
  protected readonly forBanks = computed(() => this.service() === BANKS_PAGE);
  protected readonly articles = computed(() =>
    ARTICLES.filter(({ services }) => services.includes(this.service().slug)).slice(0, 3),
  );
}
