import { Component } from '@angular/core';
import {
  PROJECT_RISKS,
  PROMISES,
  STAGES,
  SUPPORT_HOURS,
  SUPPORT_PRIORITIES,
  WAYS_TO_WORK,
} from '../../content/how-we-work';
import { Band } from '../../ui/band';
import { Copy } from '../../ui/copy';
import { PageIntro } from '../../ui/page-intro';
import { PointCards } from '../../ui/point-cards';
import { PointRows } from '../../ui/point-rows';
import { SectionHeading } from '../../ui/section-heading';
import { Severity } from '../../ui/severity';

@Component({
  selector: 'app-how-we-work',
  imports: [Band, Copy, PageIntro, PointCards, PointRows, SectionHeading, Severity],
  templateUrl: './how-we-work.html',
})
export class HowWeWork {
  protected readonly stages = STAGES;
  protected readonly ways = WAYS_TO_WORK;
  protected readonly risks = PROJECT_RISKS;
  protected readonly promises = PROMISES;
  protected readonly priorities = SUPPORT_PRIORITIES;
  protected readonly supportHours = SUPPORT_HOURS;
}
