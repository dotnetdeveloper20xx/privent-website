import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { COMMON_PROBLEMS, HANDOVER_PACK } from '../../content/home';
import { servicePage } from '../../content/service-pages';
import { SERVICE_STAGES } from '../../content/services';
import { CERTIFICATIONS } from '../../content/team';
import { Icon } from '../../ui/icon';
import { Section, SectionTabs } from '../../ui/section-tabs';
import { PlatformMap } from './platform-map';
import { Situations } from './situations';

@Component({
  selector: 'app-home',
  imports: [Icon, MatButton, PlatformMap, RouterLink, Section, SectionTabs, Situations],
  templateUrl: './home.html',
})
export class Home {
  protected readonly certifications = CERTIFICATIONS;
  protected readonly stages = SERVICE_STAGES;
  /** Each problem with the page of the service that answers it. */
  protected readonly problems = COMMON_PROBLEMS.flatMap((problem) => {
    const service = servicePage(problem.service);
    return service ? [{ ...problem, service }] : [];
  });
  protected readonly handover = HANDOVER_PACK;
}
