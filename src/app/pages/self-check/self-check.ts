import { Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { articleSummary } from '../../content/articles';
import { Answer, ANSWERS, Question, QUESTIONS, WHY_THESE } from '../../content/self-check';
import { ArticleCards } from '../../ui/article-cards';
import { PointCards } from '../../ui/point-cards';
import { Section, SectionTabs } from '../../ui/section-tabs';

/** Areas where the answer was anything but "Yes". */
export function findGaps(answers: readonly Answer[]): Question[] {
  return QUESTIONS.filter((_, index) => answers[index] && answers[index] !== 'Yes');
}

export function resultHeadline(gaps: number): string {
  if (gaps === 0) {
    return 'Your answers look healthy. A regular check will help keep it that way.';
  }
  if (gaps === 1) {
    return 'One area deserves a closer look';
  }
  return `${['Two', 'Three', 'Four', 'Five', 'Six'][gaps - 2]} areas deserve a closer look`;
}

@Component({
  selector: 'app-self-check',
  imports: [ArticleCards, MatButton, PointCards, RouterLink, Section, SectionTabs],
  templateUrl: './self-check.html',
})
export class SelfCheck {
  private readonly title = viewChild<ElementRef<HTMLElement>>('title');

  protected readonly choices = ANSWERS;
  protected readonly total = QUESTIONS.length;
  protected readonly answers = signal<readonly Answer[]>([]);
  protected readonly question = computed(() => QUESTIONS.at(this.answers().length));
  protected readonly gaps = computed(() => findGaps(this.answers()));
  protected readonly headline = computed(() => resultHeadline(this.gaps().length));

  protected readonly why = WHY_THESE;
  protected readonly articles = [
    'self-hosted-or-saas-what-really-changes',
    'who-owns-your-machine-and-ai-identities',
  ].flatMap((slug) => articleSummary(slug) ?? []);

  protected choose(answer: Answer): void {
    this.answers.update((answers) => [...answers, answer]);
    this.focusTitle();
  }

  protected back(): void {
    this.answers.update((answers) => answers.slice(0, -1));
    this.focusTitle();
  }

  protected restart(): void {
    this.answers.set([]);
    this.focusTitle();
  }

  /** Moves screen reader and keyboard users to the new question or the result. */
  private focusTitle(): void {
    setTimeout(() => this.title()?.nativeElement.focus({ preventScroll: true }));
  }
}
