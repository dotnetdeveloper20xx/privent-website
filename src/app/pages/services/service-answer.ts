import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { SERVICE_DETAILS } from '../../content/service-details';
import { BANKS_PAGE, ServicePage } from '../../content/service-pages';
import { Icon } from '../../ui/icon';

/** One service at a glance: the steps on a line, what the client receives, and the questions. */
@Component({
  selector: 'app-service-answer',
  imports: [Icon, MatButton, RouterLink, Tab, TabList, TabPanel, Tabs],
  templateUrl: './service-answer.html',
  host: { class: 'flex flex-col gap-6' },
})
export class ServiceAnswer {
  readonly service = input.required<ServicePage>();

  protected readonly detail = computed(() => SERVICE_DETAILS[this.service().slug]);
  protected readonly forBanks = computed(() => this.service() === BANKS_PAGE);
  protected readonly step = linkedSignal<string | undefined>(() => this.detail().steps[0].title);
}
