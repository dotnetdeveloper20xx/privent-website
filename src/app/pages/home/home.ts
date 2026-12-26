import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { COMMON_PROBLEMS, HANDOVER_PACK } from '../../content/home';
import { BANKS_PAGE, SERVICE_PAGES } from '../../content/service-pages';
import { CERTIFICATIONS } from '../../content/team';
import { Icon } from '../../ui/icon';
import { Section, SectionTabs } from '../../ui/section-tabs';
import { SelfCheckBand } from '../../ui/self-check-band';
import { ServiceLinks } from '../../ui/service-links';
import { PlatformMap } from './platform-map';
import { SupportTimeline } from './support-timeline';

@Component({
  selector: 'app-home',
  imports: [
    Icon,
    MatButton,
    PlatformMap,
    RouterLink,
    Section,
    SectionTabs,
    SelfCheckBand,
    ServiceLinks,
    SupportTimeline,
  ],
  templateUrl: './home.html',
})
export class Home {
  protected readonly certifications = CERTIFICATIONS;
  protected readonly services = [...SERVICE_PAGES, BANKS_PAGE];
  protected readonly problems = COMMON_PROBLEMS;
  protected readonly handover = HANDOVER_PACK;
}
