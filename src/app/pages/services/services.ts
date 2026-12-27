import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SUPPORT_PRIORITIES } from '../../content/how-we-work';
import { servicePage } from '../../content/service-pages';
import { COVERAGE, RUN_CALENDAR, SERVICE_STAGES } from '../../content/services';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { Severity } from '../../ui/severity';

/** Everything we offer in one row of six tabs: a few large names, and what the client gets. */
@Component({
  selector: 'app-services',
  imports: [Icon, MatButton, PageIntro, RouterLink, Severity, Tab, TabList, TabPanel, Tabs],
  templateUrl: './services.html',
})
export class Services {
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);

  protected readonly stages = SERVICE_STAGES.map((stage) => ({
    ...stage,
    items: stage.items.map((item) => ({ ...item, link: servicePage(item.page)?.path })),
  }));
  protected readonly calendar = RUN_CALENDAR;
  protected readonly priorities = SUPPORT_PRIORITIES;
  protected readonly coverage = COVERAGE;

  /** The tab in the address, otherwise the first one. */
  protected readonly selected = linkedSignal<string | undefined>(
    () => (this.stages.find(({ slug }) => slug === this.fragment()) ?? this.stages[0]).slug,
  );
}
