import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { email, form, FormField, maxLength, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { ASSESSMENT_LISTS, ASSESSMENT_STEPS } from '../../content/assessment';
import { EnquiryResult, EnquiryService } from '../../core/enquiry';
import { EmailFallback } from '../../ui/email-fallback';

/** The contact details come after the questions. */
const LAST_STEP = ASSESSMENT_STEPS.length + 1;

type ListName = keyof typeof ASSESSMENT_LISTS;

interface AssessmentRequest extends Record<ListName, string> {
  name: string;
  company: string;
  email: string;
  message: string;
  source: string;
}

@Component({
  selector: 'app-assessment-form',
  imports: [EmailFallback, FormField, MatButton, MatFormFieldModule, MatInput, RouterLink],
  templateUrl: './assessment-form.html',
  host: { class: 'card flex min-h-[620px] flex-col gap-5 p-[clamp(20px,2.6vw,32px)]!' },
})
export class AssessmentForm {
  private readonly enquiries = inject(EnquiryService);
  private readonly title = viewChild<ElementRef<HTMLElement>>('title');

  protected readonly steps = ASSESSMENT_STEPS;
  protected readonly lists = ASSESSMENT_LISTS;
  protected readonly listNames = Object.keys(ASSESSMENT_LISTS) as ListName[];
  protected readonly lastStep = LAST_STEP;

  protected readonly step = signal(1);
  protected readonly result = signal<EnquiryResult | undefined>(undefined);
  /** What was ticked, by question. */
  protected readonly ticked = signal<Readonly<Record<string, readonly string[]>>>({});
  protected readonly request = signal<AssessmentRequest>({
    version: '',
    accounts: '',
    team: '',
    timing: '',
    name: '',
    company: '',
    email: '',
    message: '',
    source: '',
  });
  protected readonly fields = form(this.request, (path) => {
    required(path.name, { message: 'Enter your name.' });
    required(path.company, { message: 'Enter your company.' });
    required(path.email, { message: 'Enter your work email.' });
    email(path.email, { message: 'Enter an email address like name@company.com.' });
    maxLength(path.message, 1000, { message: 'Please keep it under 1,000 characters.' });
  });

  protected isTicked(question: string, option: string): boolean {
    return this.ticked()[question]?.includes(option) ?? false;
  }

  protected tick(question: string, option: string): void {
    this.ticked.update((ticked) => {
      const before = ticked[question] ?? [];
      return {
        ...ticked,
        [question]: before.includes(option)
          ? before.filter((item) => item !== option)
          : [...before, option],
      };
    });
  }

  /** The submit button, or Enter, continues until the last step and then sends the request. */
  protected async next(event: Event): Promise<void> {
    event.preventDefault();
    if (this.step() < LAST_STEP) {
      this.goTo(this.step() + 1);
      return;
    }
    await submit(this.fields, {
      action: async () => {
        this.result.set(
          await this.enquiries.send({ subject: 'Assessment request', fields: this.answers() }),
        );
        this.focusTitle();
        return undefined;
      },
      onInvalid: () => this.fields().errorSummary().at(0)?.fieldTree().focusBoundControl(),
    });
  }

  /** Returns to the last step with everything the visitor typed still in place. */
  protected edit(): void {
    this.result.set(undefined);
    this.focusTitle();
  }

  protected goTo(step: number): void {
    this.step.set(step);
    this.focusTitle();
  }

  /** Who is asking, and then every question that was answered. */
  private answers(): Record<string, string> {
    const request = this.request();
    const answers = [
      ['Name', request.name],
      ['Company', request.company],
      ['Email', request.email],
      ...ASSESSMENT_STEPS.flatMap(({ choices }) =>
        choices.map(({ title, options }) => [
          title,
          options.filter((option) => this.isTicked(title, option)).join(', '),
        ]),
      ),
      ...this.listNames.map((name) => [ASSESSMENT_LISTS[name].title, request[name]]),
      ['Message', request.message.trim()],
      ['How they heard about us', request.source.trim()],
    ];
    return Object.fromEntries(answers.filter(([, answer]) => answer));
  }

  private focusTitle(): void {
    setTimeout(() => this.title()?.nativeElement.focus({ preventScroll: true }));
  }
}
