import { Component } from '@angular/core';
import { ASSESSMENT_FAQ, ASSESSMENT_NOTE, ASSESSMENT_SCOPE } from '../../content/assessment';
import { SITE } from '../../core/site';
import { Copy } from '../../ui/copy';
import { Icon } from '../../ui/icon';
import { PointRows } from '../../ui/point-rows';
import { SectionHeading } from '../../ui/section-heading';
import { AssessmentForm } from './assessment-form';

@Component({
  selector: 'app-assessment',
  imports: [AssessmentForm, Copy, Icon, PointRows, SectionHeading],
  templateUrl: './assessment.html',
})
export class Assessment {
  protected readonly scope = ASSESSMENT_SCOPE;
  protected readonly note = ASSESSMENT_NOTE;
  protected readonly faq = ASSESSMENT_FAQ;
  protected readonly site = SITE;
}
