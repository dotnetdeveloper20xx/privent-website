import { Component, computed, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { SupportState, VERSION_CHOICES, versionAdvice } from '../../content/versions';
import { Icon } from '../../ui/icon';
import { IconName } from '../../ui/icons';

const LOOK: Readonly<Record<SupportState, { icon: IconName; colour: string; label: string }>> = {
  ended: { icon: 'close', colour: 'text-critical', label: 'Out of standard support' },
  unfixed: { icon: 'close', colour: 'text-critical', label: 'No more security fixes' },
  soon: { icon: 'update', colour: 'text-high', label: 'Ends within a year' },
  supported: { icon: 'check_circle', colour: 'text-ok', label: 'Supported' },
  unknown: { icon: 'troubleshoot', colour: 'text-brand', label: 'Not known yet' },
};

/** Pick a version, see how long it is supported and what to do next. */
@Component({
  selector: 'app-version-check',
  imports: [Icon, MatButton, RouterLink],
  template: `
    <div class="grid overflow-hidden rounded-panel nav:grid-cols-2">
      <fieldset class="navy-field p-[clamp(20px,3vw,40px)] text-white">
        <legend class="float-left mb-5 w-full text-[26px] leading-tight font-bold">
          Which version are you on?
        </legend>
        <div class="clear-both grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          @for (choice of choices; track choice) {
            <label
              class="flex min-h-12 cursor-pointer items-center justify-center rounded-control border border-white/30 bg-white/8 px-2 text-center leading-tight font-semibold transition-colors hover:bg-white/15 has-checked:border-white has-checked:bg-white has-checked:text-navy has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
            >
              <input
                type="radio"
                name="version"
                class="sr-only"
                [value]="choice"
                [checked]="choice === selected()"
                (change)="selected.set(choice)"
              />
              {{ choice }}
            </label>
          }
        </div>
        <p class="mt-5 text-on-navy">Several versions? Pick the oldest.</p>
      </fieldset>

      <div
        aria-live="polite"
        class="flex min-h-[400px] flex-col justify-center gap-4 border border-t-0 border-line bg-white p-[clamp(20px,3vw,40px)] nav:border-t nav:border-l-0"
      >
        @if (advice(); as result) {
          @let look = looks[result.state];
          <p class="flex items-center gap-2.5 font-semibold" [class]="look.colour">
            <app-icon [name]="look.icon" />{{ look.label }}
          </p>
          <h3 class="text-[24px] leading-tight">{{ result.headline }}</h3>
          <p class="text-body">{{ result.text }}</p>
          <div>
            <h4 class="font-bold">What to do next</h4>
            <ol class="mt-2 flex list-decimal flex-col gap-1.5 pl-6 text-body">
              @for (step of result.steps; track step) {
                <li>{{ step }}</li>
              }
            </ol>
          </div>
          <a matButton="filled" class="self-start" routerLink="/assessment">Plan it with us</a>
        } @else {
          <p class="max-w-[36ch] text-lead text-muted">
            Choose your version to see how long it gets support and security fixes, and what to do
            next.
          </p>
        }
      </div>
    </div>
  `,
})
export class VersionCheck {
  protected readonly choices = VERSION_CHOICES;
  protected readonly looks = LOOK;
  protected readonly selected = signal<string | undefined>(undefined);
  protected readonly advice = computed(() => {
    const choice = this.selected();
    return choice && versionAdvice(choice, new Date());
  });
}
