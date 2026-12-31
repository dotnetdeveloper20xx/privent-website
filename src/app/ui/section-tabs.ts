import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  contentChildren,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  linkedSignal,
  TemplateRef,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

/** One part of a page inside app-section-tabs: `<ng-template appSection="questions" label="Questions">`. */
@Directive({ selector: 'ng-template[appSection]' })
export class Section {
  /** Name in the address, so that a link with this fragment opens the tab. */
  readonly name = input.required<string>({ alias: 'appSection' });
  readonly label = input.required<string>();
  readonly template = inject(TemplateRef);
}

/**
 * The parts of a page behind tabs of one size, so that the page stays short. Every part is in the HTML from the
 * start, for search engines, and all of them are printed.
 *
 * Anything else put inside stands to the right of the tabs, or below them on a narrow screen.
 *
 * On a computer the parts share one grid cell and the last element of each part grows to fill it, so
 * every tab takes the same space. Give the parts a similar amount to say, or the space looks empty.
 */
@Component({
  selector: 'app-section-tabs',
  imports: [NgTemplateOutlet, Tab, TabList, TabPanel, Tabs],
  template: `
    <div ngTabs class="flex flex-col gap-6 print:block">
      <div class="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 xl:flex-nowrap">
        <ul
          ngTabList
          selectionMode="follow"
          class="grid auto-rows-fr grid-cols-2 gap-1.5 max-sm:w-full nav:auto-cols-fr nav:grid-flow-col nav:grid-cols-none rounded-card border border-line bg-white p-1.5 print:hidden"
          [attr.aria-label]="label()"
          [(selectedTab)]="selected"
        >
          @for (section of sections(); track section.name()) {
            <li
              ngTab
              class="pill justify-center px-5 xl:max-2xl:px-3 py-1.5 text-center leading-tight font-semibold text-body hover:bg-tint aria-selected:bg-brand aria-selected:text-white"
              [value]="section.name()"
            >
              {{ section.label() }}
            </li>
          }
        </ul>
        <ng-content />
      </div>
      <div class="nav:grid nav:grid-cols-[minmax(0,1fr)] print:block!">
        @for (section of sections(); track section.name()) {
          <div
            ngTabPanel
            class="rounded-card max-nav:inert:hidden nav:flex nav:flex-col nav:[grid-area:1/1] nav:inert:invisible nav:[&>:last-child]:grow print:visible! print:block!"
            [value]="section.name()"
          >
            <h2 class="sr-only print:hidden">{{ section.label() }}</h2>
            <ng-container [ngTemplateOutlet]="section.template" />
          </div>
        }
      </div>
    </div>
  `,
  host: { class: 'block' },
})
export class SectionTabs {
  /** Says what the tabs are about, for screen readers. */
  readonly label = input.required<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);
  protected readonly sections = contentChildren(Section);
  /** The tab in the address, otherwise the first one. */
  protected readonly selected = linkedSignal<string | undefined>(
    () => this.asked() ?? this.sections()[0]?.name(),
  );

  constructor() {
    effect(() => {
      if (this.asked()) {
        // After the router has finished with its own scrolling.
        setTimeout(() => this.host.nativeElement.scrollIntoView());
      }
    });
  }

  private asked(): string | undefined {
    const fragment = this.fragment();
    return this.sections().some((section) => section.name() === fragment)
      ? (fragment ?? undefined)
      : undefined;
  }
}
