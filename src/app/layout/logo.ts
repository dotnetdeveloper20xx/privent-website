import { NgOptimizedImage } from '@angular/common';
import { booleanAttribute, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** The shield logo and the motto. It is shown large, because the figure is lost at a small size. */
@Component({
  selector: 'app-logo',
  imports: [NgOptimizedImage, RouterLink],
  template: `
    <a
      routerLink="/"
      class="flex"
      [class]="
        onDark() ? 'flex-col items-start gap-3 text-on-navy' : 'items-center gap-4 text-body'
      "
    >
      <img
        class="w-auto"
        [class]="onDark() ? 'h-28' : 'h-18 sm:h-22'"
        width="692"
        height="360"
        alt="PRiVENT"
        [priority]="!onDark()"
        [ngSrc]="onDark() ? 'images/logo-for-dark.webp' : 'images/logo.webp'"
      />
      <span
        class="text-[0.9375rem] leading-[1.35] font-medium"
        [class]="onDark() ? '' : 'border-l border-line pl-4 max-sm:hidden nav:max-[85rem]:hidden'"
      >
        PAM made easy.
        @if (!onDark()) {
          <br />
        }
        Abuse made hard.
      </span>
    </a>
  `,
  host: { class: 'block' },
})
export class Logo {
  readonly onDark = input(false, { transform: booleanAttribute });
}
