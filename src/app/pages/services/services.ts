import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BANKS_PAGE, SERVICE_PAGES } from '../../content/service-pages';
import { COVERAGE, SERVICE_AREAS } from '../../content/services';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { Section, SectionTabs } from '../../ui/section-tabs';
import { ServiceLinks } from '../../ui/service-links';

@Component({
  selector: 'app-services',
  imports: [
    Icon,
    PageIntro,
    RouterLink,
    Section,
    SectionTabs,
    ServiceLinks,
    Tab,
    TabList,
    TabPanel,
    Tabs,
  ],
  templateUrl: './services.html',
})
export class Services {
  protected readonly pages = [...SERVICE_PAGES, BANKS_PAGE];
  /** The four areas, each with links to the pages that cover it in detail. */
  protected readonly areas = SERVICE_AREAS.map((area) => ({
    ...area,
    pages: SERVICE_PAGES.filter(({ slug }) => area.pages.includes(slug)),
  }));
  protected readonly selected = signal<string | undefined>(SERVICE_AREAS[0].slug);
  protected readonly coverage = COVERAGE;
}
