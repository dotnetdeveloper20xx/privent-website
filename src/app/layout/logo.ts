import { booleanAttribute, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** The name with the motto under it. */
@Component({
  selector: 'app-logo',
  imports: [RouterLink],
  template: `
    <a
      routerLink="/"
      class="inline-flex min-h-11 items-center gap-3 max-[379px]:gap-2"
      [class]="onDark() ? 'text-white' : 'text-navy'"
    >
      <span
        aria-hidden="true"
        class="grid size-11 max-[379px]:size-10 shrink-0 place-items-center rounded-control text-[1.4375rem] leading-none font-bold text-brand"
        [class]="onDark() ? 'bg-white' : 'bg-tint'"
        >P</span
      >
      <span class="flex flex-col">
        <span class="text-[1.4375rem] leading-[1.1] font-bold tracking-[0.01em]"
          >PR<span [class]="onDark() ? 'text-lilac' : 'text-brand'">i</span>VENT</span
        >
        <span
          class="text-[0.7812rem] max-[379px]:text-[0.7188rem] leading-[1.3] font-medium whitespace-nowrap"
          [class]="onDark() ? 'text-on-navy' : 'text-muted'"
          >{{ motto }}</span
        >
      </span>
    </a>
  `,
})
export class Logo {
  readonly onDark = input(false, { transform: booleanAttribute });
  protected readonly motto = 'PAM made easy. Abuse made hard.';
}
