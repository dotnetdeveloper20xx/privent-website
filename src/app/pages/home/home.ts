import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { COMMON_PROBLEMS, HANDOVER_PACK } from '../../content/home';
import { BANKS_PAGE, servicePage, SERVICE_PAGES } from '../../content/service-pages';
import { CERTIFICATIONS } from '../../content/team';
import { Icon } from '../../ui/icon';
import { Section, SectionTabs } from '../../ui/section-tabs';
import { ServiceLinks } from '../../ui/service-links';
import { HiddenProblems } from './hidden-problems';
import { PlatformMap } from './platform-map';

@Component({
  selector: 'app-home',
  imports: [
    HiddenProblems,
    Icon,
    MatButton,
    PlatformMap,
    RouterLink,
    Section,
    SectionTabs,
    ServiceLinks,
  ],
  templateUrl: './home.html',
})
export class Home {
  protected readonly certifications = CERTIFICATIONS;
  protected readonly services = [...SERVICE_PAGES, BANKS_PAGE];
  /** Each problem with the page of the service that answers it. */
  protected readonly problems = COMMON_PROBLEMS.flatMap((problem) => {
    const service = servicePage(problem.service);
    return service ? [{ ...problem, service }] : [];
  });
  protected readonly handover = HANDOVER_PACK;
}
