import { Component } from '@angular/core';
import {
  PROJECT_RISKS,
  PROMISES,
  STAGES,
  SUPPORT_PRIORITIES,
  WAYS_TO_WORK,
} from '../../content/how-we-work';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { PointRows } from '../../ui/point-rows';
import { SectionHeading } from '../../ui/section-heading';
import { Severity, SeverityBar } from '../../ui/severity';
import { WaysToWork } from '../../ui/ways-to-work';

@Component({
  selector: 'app-how-we-work',
  imports: [Icon, PageIntro, PointRows, SectionHeading, Severity, SeverityBar, WaysToWork],
  templateUrl: './how-we-work.html',
})
export class HowWeWork {
  protected readonly stages = STAGES;
  protected readonly ways = WAYS_TO_WORK;
  protected readonly risks = PROJECT_RISKS;
  protected readonly promises = PROMISES;
  protected readonly priorities = SUPPORT_PRIORITIES;
}
