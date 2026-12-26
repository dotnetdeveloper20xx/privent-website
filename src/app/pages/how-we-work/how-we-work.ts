import { Component } from '@angular/core';
import {
  PROJECT_RISKS,
  PROMISES,
  SUPPORT_PRIORITIES,
  WAYS_TO_WORK,
} from '../../content/how-we-work';
import { PageIntro } from '../../ui/page-intro';
import { PointRows } from '../../ui/point-rows';
import { Section, SectionTabs } from '../../ui/section-tabs';
import { Severity, SeverityBar } from '../../ui/severity';
import { WaysToWork } from '../../ui/ways-to-work';
import { StagePicker } from './stage-picker';

@Component({
  selector: 'app-how-we-work',
  imports: [
    PageIntro,
    PointRows,
    Section,
    SectionTabs,
    Severity,
    SeverityBar,
    StagePicker,
    WaysToWork,
  ],
  templateUrl: './how-we-work.html',
})
export class HowWeWork {
  protected readonly ways = WAYS_TO_WORK;
  protected readonly risks = PROJECT_RISKS;
  protected readonly promises = PROMISES;
  protected readonly priorities = SUPPORT_PRIORITIES;
}
