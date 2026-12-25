import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { ARTICLES } from '../../content/articles';
import { ACCOUNTS } from '../../content/client-check';
import { CLIENT_QUOTE, COMMON_PROBLEMS, KEY_FIGURES } from '../../content/home';
import { SERVICE_AREAS } from '../../content/services';
import { FEATURED_CLIENTS } from '../../content/work';
import { ArticleCards } from '../../ui/article-cards';
import { Badges } from '../../ui/badges';
import { Band } from '../../ui/band';
import { ClientCheckFrame } from '../../ui/client-check-frame';
import { Copy } from '../../ui/copy';
import { Icon } from '../../ui/icon';
import { MetricCard } from '../../ui/metric-card';
import { People } from '../../ui/people';
import { PointRows } from '../../ui/point-rows';
import { SectionHeading } from '../../ui/section-heading';
import { SelfCheckBand } from '../../ui/self-check-band';

@Component({
  selector: 'app-home',
  imports: [
    ArticleCards,
    Badges,
    Band,
    ClientCheckFrame,
    Copy,
    Icon,
    MatButton,
    MetricCard,
    People,
    PointRows,
    RouterLink,
    SectionHeading,
    SelfCheckBand,
  ],
  templateUrl: './home.html',
})
export class Home {
  protected readonly clients = FEATURED_CLIENTS;
  protected readonly figures = KEY_FIGURES;
  protected readonly areas = SERVICE_AREAS;
  protected readonly problems = COMMON_PROBLEMS;
  protected readonly quote = CLIENT_QUOTE;
  protected readonly accounts = ACCOUNTS;
  protected readonly articles = ARTICLES.slice(0, 3);
}
