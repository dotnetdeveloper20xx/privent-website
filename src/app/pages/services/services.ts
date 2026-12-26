import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Location } from '@angular/common';
import { afterRenderEffect, Component, inject, input, linkedSignal } from '@angular/core';
import { BANKS_PAGE, SERVICE_PAGES } from '../../content/service-pages';
import { COVERAGE } from '../../content/services';
import { Icon } from '../../ui/icon';
import { Reveals } from '../../ui/reveals';
import { ServiceAnswer } from './service-answer';

const SERVICES = [...SERVICE_PAGES, BANKS_PAGE];

/** All services in one list, with the chosen one beside it. */
@Component({
  selector: 'app-services',
  imports: [Icon, Reveals, ServiceAnswer, Tab, TabList, TabPanel, Tabs],
  templateUrl: './services.html',
  host: { class: 'calm' },
})
export class Services {
  /** Slug of the service to open, from the address. */
  readonly show = input<string>();

  protected readonly services = SERVICES;
  protected readonly coverage = COVERAGE;
  protected readonly selected = linkedSignal<string | undefined>(
    () => (SERVICES.find(({ slug }) => slug === this.show()) ?? SERVICES[0]).slug,
  );

  constructor() {
    const location = inject(Location);
    let shown: string | undefined;
    afterRenderEffect(() => {
      // Keeps the choice in the address, so that a link or the Back button returns to it.
      const selected = this.selected();
      if (shown && selected && selected !== shown) {
        location.replaceState('/services', `show=${selected}`);
      }
      shown = selected;
    });
  }
}
