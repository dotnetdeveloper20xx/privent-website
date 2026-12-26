import { Component, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import {
  REPORT,
  REPORT_AREAS,
  REPORT_FIGURES,
  REPORT_FINDINGS,
  REPORT_LIMITS,
  REPORT_PLAN,
} from '../../content/sample-report';
import { SITE } from '../../core/site';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { Section, SectionTabs } from '../../ui/section-tabs';
import { Severity } from '../../ui/severity';

/** An assessment report for a made-up client. Printing this page gives the PDF, see scripts/downloads.mjs. */
@Component({
  selector: 'app-sample-report',
  imports: [Icon, MatButton, PageIntro, RouterLink, Section, SectionTabs, Severity],
  templateUrl: './sample-report.html',
})
export class SampleReport {
  protected readonly site = SITE;
  protected readonly report = REPORT;
  protected readonly figures = REPORT_FIGURES;
  protected readonly areas = REPORT_AREAS;
  protected readonly findings = REPORT_FINDINGS;
  protected readonly plan = REPORT_PLAN;
  protected readonly limits = REPORT_LIMITS;

  /** The finding that is open. All are closed at first, so the list is as long as the other tabs. */
  protected readonly open = signal<number | undefined>(undefined);

  protected readonly ratingClass = {
    Good: 'bg-ok-soft text-ok',
    Improve: 'bg-white text-high',
    'Act now': 'bg-critical text-white',
  } as const;

  protected toggle(index: number): void {
    this.open.update((open) => (open === index ? undefined : index));
  }
}
