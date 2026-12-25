import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { COMMON_PROBLEMS, HANDOVER_PACK } from '../../content/home';
import { FEATURED_CLIENTS } from '../../content/work';
import { Certifications } from '../../ui/certifications';
import { Icon } from '../../ui/icon';
import { SectionHeading } from '../../ui/section-heading';
import { SelfCheckBand } from '../../ui/self-check-band';
import { PlatformMap } from './platform-map';

@Component({
  selector: 'app-home',
  imports: [
    Certifications,
    Icon,
    MatButton,
    PlatformMap,
    RouterLink,
    SectionHeading,
    SelfCheckBand,
  ],
  templateUrl: './home.html',
})
export class Home {
  protected readonly clients = FEATURED_CLIENTS;
  protected readonly problems = COMMON_PROBLEMS;
  protected readonly handover = HANDOVER_PACK;
}
