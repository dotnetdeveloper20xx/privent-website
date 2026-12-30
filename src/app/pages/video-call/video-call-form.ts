import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import {
  apply,
  email,
  form,
  FormField,
  FormRoot,
  maxLength,
  required,
  schema,
  validate,
} from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { VIDEO_APPS } from '../../content/video-call';
import { CallTime, callTimeText, momentOf } from '../../core/call-time';
import { EnquiryResult, EnquiryService } from '../../core/enquiry';
import { EmailFallback } from '../../ui/email-fallback';

/** The labels are known to public/send.php, which gives each time a button in the email. */
const CHOICES = [
  { name: 'first', label: 'First choice' },
  { name: 'second', label: 'Second choice' },
  { name: 'third', label: 'Third choice' },
] as const;

/** A time in the future. It can stay empty when it is optional, but not half filled in. */
const callTime = (optional: boolean) =>
  schema<CallTime>((path) => {
    validate(path.date, ({ value, valueOf }) => {
      const time = valueOf(path.time);
      if (!value()) {
        return optional && !time ? undefined : { kind: 'required', message: 'Choose a day.' };
      }
      const moment = momentOf({ date: value(), time: time || '23:59' });
      return moment.getTime() > Date.now()
        ? undefined
        : { kind: 'past', message: 'Choose a time that is still to come.' };
    });
    validate(path.time, ({ value, valueOf }) =>
      value() || (optional && !valueOf(path.date))
        ? undefined
        : { kind: 'required', message: 'Choose a time.' },
    );
  });

@Component({
  selector: 'app-video-call-form',
  imports: [
    EmailFallback,
    FormField,
    FormRoot,
    MatButton,
    MatFormFieldModule,
    MatInput,
    RouterLink,
  ],
  templateUrl: './video-call-form.html',
  host: { class: 'card flex flex-col gap-5 p-[clamp(1.25rem,2.6vw,2rem)]!' },
})
export class VideoCallForm {
  private readonly enquiries = inject(EnquiryService);
  private readonly title = viewChild<ElementRef<HTMLElement>>('title');

  protected readonly apps = VIDEO_APPS;
  protected readonly thirdOpen = signal(false);
  protected readonly choices = computed(() => (this.thirdOpen() ? CHOICES : CHOICES.slice(0, 2)));
  protected readonly result = signal<EnquiryResult | undefined>(undefined);

  private readonly request = signal({
    first: { date: '', time: '' },
    second: { date: '', time: '' },
    third: { date: '', time: '' },
    app: VIDEO_APPS[0] as string,
    topic: '',
    name: '',
    company: '',
    email: '',
  });
  protected readonly fields = form(
    this.request,
    (path) => {
      apply(path.first, callTime(false));
      apply(path.second, callTime(true));
      apply(path.third, callTime(true));
      required(path.topic, { message: 'Tell us in a few words, so the right person joins.' });
      maxLength(path.topic, 1000, { message: 'Please keep it under 1,000 characters.' });
      required(path.name, { message: 'Enter your name.' });
      required(path.company, { message: 'Enter your company.' });
      required(path.email, { message: 'Enter your work email.' });
      email(path.email, { message: 'Enter an email address like name@company.com.' });
    },
    {
      submission: {
        action: async () => {
          this.result.set(
            await this.enquiries.send({
              subject: 'Video call request',
              replyTo: this.request().email,
              fields: this.answers(),
            }),
          );
          this.focusTitle();
          return undefined;
        },
        onInvalid: () => this.fields().errorSummary().at(0)?.fieldTree().focusBoundControl(),
      },
    },
  );

  /** Returns to the form with everything the visitor typed still in place. */
  protected edit(): void {
    this.result.set(undefined);
    this.focusTitle();
  }

  private answers(): Record<string, string> {
    const request = this.request();
    return Object.fromEntries([
      ['Name', request.name],
      ['Company', request.company],
      ['Email', request.email],
      ...CHOICES.filter(({ name }) => request[name].date).map(({ name, label }) => [
        label,
        callTimeText(request[name]),
      ]),
      ['Video app', request.app],
      ['To discuss', request.topic.trim()],
    ]);
  }

  private focusTitle(): void {
    setTimeout(() => this.title()?.nativeElement.focus({ preventScroll: true }));
  }
}
