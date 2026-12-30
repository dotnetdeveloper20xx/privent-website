import { Component } from '@angular/core';
import { VIDEO_CALL_STEPS } from '../../content/video-call';
import { VideoCallForm } from './video-call-form';

@Component({
  selector: 'app-video-call',
  imports: [VideoCallForm],
  template: `
    <section class="border-b border-line bg-linear-to-r from-white to-tint">
      <div
        class="wrap fit-grid items-start gap-x-16 gap-y-7 py-[clamp(1.75rem,3.6vw,3.25rem)] [--fit:27.5rem]"
      >
        <!-- In one column, the form comes straight after the heading. -->
        <div class="flex flex-col gap-7 max-lg:contents">
          <div class="flex flex-col gap-4 max-lg:order-1">
            <h1 class="text-[clamp(1.875rem,3.7vw,3rem)]">Request a video call</h1>
            <p class="max-w-[56ch] text-lead text-body">
              Talk to one of our IDIRA (CyberArk) specialists face to face. Tell us when suits you,
              and we reply by email.
            </p>
          </div>
          <div class="flex flex-col gap-3 max-lg:order-3">
            <h2 class="text-h3">What happens next</h2>
            <ol class="flex flex-col gap-3">
              @for (step of steps; track step.title) {
                <li class="flex gap-4 rounded-card border border-line bg-white p-5">
                  <span
                    aria-hidden="true"
                    class="grid size-10 shrink-0 place-items-center rounded-control bg-tint text-h3 font-bold text-brand"
                    >{{ $index + 1 }}</span
                  >
                  <span class="flex flex-col gap-1">
                    <strong class="text-h3 font-semibold">{{ step.title }}</strong>
                    <span class="leading-normal text-body">{{ step.text }}</span>
                  </span>
                </li>
              }
            </ol>
          </div>
        </div>
        <app-video-call-form class="text-navy max-lg:order-2" />
      </div>
    </section>
  `,
})
export class VideoCall {
  protected readonly steps = VIDEO_CALL_STEPS;
}
