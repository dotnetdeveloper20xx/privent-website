import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ASSESSMENT_FAQ, ASSESSMENT_SCOPE } from '../../content/assessment';
import { SITE } from '../../core/site';
import { Icon } from '../../ui/icon';
import { WhatsAppButton } from '../../ui/whats-app-button';
import { AssessmentForm } from './assessment-form';

@Component({
  selector: 'app-assessment',
  imports: [AssessmentForm, Icon, RouterLink, WhatsAppButton],
  templateUrl: './assessment.html',
})
export class Assessment {
  protected readonly scope = ASSESSMENT_SCOPE;
  protected readonly faq = ASSESSMENT_FAQ;
  /** The question whose detail is shown. There is always one, so the page does not jump. */
  protected readonly chosen = signal(ASSESSMENT_FAQ[0]);
  protected readonly site = SITE;
}
