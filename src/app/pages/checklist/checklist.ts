import { Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import {
  CHECK_ANSWERS,
  CheckAnswer,
  checklistFor,
  Platform,
  PLATFORMS,
} from '../../content/checklist';
import { HealthCheck, resultOf } from '../../core/health-check';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { BlankChecklist } from './blank-checklist';
import { HealthCheckResultView } from './health-check-result';

/** The health check that people fill in themselves. The answers never leave this page by themselves. */
@Component({
  selector: 'app-checklist',
  imports: [BlankChecklist, HealthCheckResultView, Icon, MatButton, PageIntro, RouterLink],
  templateUrl: './checklist.html',
})
export class Checklist {
  private readonly title = viewChild<ElementRef<HTMLElement>>('title');

  protected readonly platforms = PLATFORMS;
  protected readonly choices = CHECK_ANSWERS;
  protected readonly preview = checklistFor('both');

  protected readonly platform = signal<Platform | undefined>(undefined);
  protected readonly answers = signal<HealthCheck['answers']>({});
  protected readonly unused = signal<readonly string[]>([]);
  /** The area on the page. After the last one comes the result. */
  protected readonly step = signal(0);

  protected readonly check = computed<HealthCheck>(() => ({
    platform: this.platform() ?? 'both',
    answers: this.answers(),
    unused: this.unused(),
  }));
  protected readonly areas = computed(() => checklistFor(this.check().platform));
  protected readonly area = computed(() => this.areas().at(this.step()));
  protected readonly result = computed(() => resultOf(this.check()));

  protected start(platform: Platform): void {
    this.platform.set(platform);
    this.goTo(0);
  }

  protected restart(): void {
    this.answers.set({});
    this.unused.set([]);
    this.platform.set(undefined);
    this.goTo(0);
  }

  protected goTo(step: number): void {
    this.step.set(step);
    setTimeout(() => this.title()?.nativeElement.focus());
  }

  protected answer(check: string, answer: CheckAnswer): void {
    this.answers.update((answers) => ({ ...answers, [check]: answer }));
  }

  protected toggleUnused(area: string): void {
    this.unused.update((unused) =>
      unused.includes(area) ? unused.filter((title) => title !== area) : [...unused, area],
    );
  }
}
