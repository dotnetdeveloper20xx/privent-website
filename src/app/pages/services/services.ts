import { Component, computed, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { COVERAGE, SERVICE_AREAS, serviceArea } from '../../content/services';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { SectionHeading } from '../../ui/section-heading';

@Component({
  selector: 'app-services',
  imports: [Icon, PageIntro, RouterLink, RouterLinkActive, SectionHeading],
  templateUrl: './services.html',
})
export class Services {
  /** Service area from the address, for example "assess" in /services/assess. */
  readonly area = input.required<string>();

  protected readonly areas = SERVICE_AREAS;
  protected readonly selected = computed(() => serviceArea(this.area()) ?? SERVICE_AREAS[0]);
  protected readonly coverage = COVERAGE;
}
