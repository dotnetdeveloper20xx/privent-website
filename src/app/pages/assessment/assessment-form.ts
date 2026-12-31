import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { email, form, FormField, maxLength, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { ASSESSMENT_LISTS, ASSESSMENT_STEPS } from '../../content/assessment';
import { EnquiryResult, EnquiryService } from '../../core/enquiry';
import { CopyNote } from '../../ui/copy-note';
import { EmailFallback } from '../../ui/email-fallback';

/** The contact details come after the questions. */
const LAST_STEP = ASSESSMENT_STEPS.length + 1;

/** More answers than this wait behind a button. */
const FIRST_ANSWERS = 6;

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
  imports: [
    CopyNote,
    EmailFallback,
    FormField,
    MatButton,
    MatFormFieldModule,
    MatInput,
    RouterLink,
  ],
  templateUrl: './assessment-form.html',
  host: { class: 'card flex flex-col gap-5 p-[clamp(1.25rem,2.6vw,2rem)]!' },
})
export class AssessmentForm {
  private readonly enquiries = inject(EnquiryService);
  private readonly title = viewChild<ElementRef<HTMLElement>>('title');

  protected readonly steps = ASSESSMENT_STEPS;
  protected readonly lists = ASSESSMENT_LISTS;
  protected readonly lastStep = LAST_STEP;

  protected readonly step = signal(1);
  protected readonly result = signal<EnquiryResult | undefined>(undefined);
  /** The question on the page. There is none in the last step. */
  protected readonly current = computed(() => ASSESSMENT_STEPS.at(this.step() - 1));
  /** Steps where the visitor asked for more answers. */
  private readonly expanded = signal<readonly number[]>([]);
  protected readonly options = computed(() => {
    const options = this.current()?.question?.options ?? [];
    return this.expanded().includes(this.step()) ? options : options.slice(0, FIRST_ANSWERS);
  });
  protected readonly noteOpen = signal(false);
  /** What was ticked, by question. */
  protected readonly ticked = signal<Readonly<Record<string, readonly string[]>>>({});
  /** The version is only asked of those who said they run it themselves. */
  protected readonly listNames = computed(() =>
    (Object.keys(ASSESSMENT_LISTS) as ListName[]).filter(
      (name) => name !== 'version' || this.isTicked('Products in use', 'Self-hosted PAM'),
    ),
  );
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

  protected showAll(): void {
    this.expanded.update((steps) => [...steps, this.step()]);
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
          await this.enquiries.send({
            subject: 'Assessment request',
            replyTo: this.request().email,
            fields: this.answers(),
          }),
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
      ...ASSESSMENT_STEPS.flatMap(({ question }) => question ?? []).map(({ title, options }) => [
        title,
        options.filter((option) => this.isTicked(title, option)).join(', '),
      ]),
      ...this.listNames().map((name) => [ASSESSMENT_LISTS[name].title, request[name]]),
      ['Message', request.message.trim()],
      ['How they heard about us', request.source.trim()],
    ];
    return Object.fromEntries(answers.filter(([, answer]) => answer));
  }

  private focusTitle(): void {
    setTimeout(() => this.title()?.nativeElement.focus({ preventScroll: true }));
  }
}
