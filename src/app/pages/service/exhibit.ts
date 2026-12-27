import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Exhibit as ExhibitContent } from '../../content/service-details';
import { monthName, PLATFORM_VERSIONS, VERSION_POLICY } from '../../content/versions';
import { ClientCheckFrame } from '../../ui/client-check-frame';
import { DataTable } from '../../ui/data-table';
import { FindingList } from '../../ui/finding-list';
import { Icon } from '../../ui/icon';
import { PointCards } from '../../ui/point-cards';
import { PointRows } from '../../ui/point-rows';
import { SectionHeading } from '../../ui/section-heading';
import { WaysToWork } from '../../ui/ways-to-work';
import { VersionCheck } from './version-check';

/** The part of a service page that is particular to that service, such as a table of versions. */
@Component({
  selector: 'app-exhibit',
  imports: [
    ClientCheckFrame,
    DataTable,
    FindingList,
    Icon,
    PointCards,
    PointRows,
    RouterLink,
    SectionHeading,
    VersionCheck,
    WaysToWork,
  ],
  template: `
    @let item = content();
    @if (item.kind !== 'findings') {
      <app-section-heading [title]="item.title" [lead]="item.lead" />
    }
    @switch (item.kind) {
      @case ('findings') {
        <div class="grid items-center gap-x-10 gap-y-5 nav:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div class="flex flex-col items-start gap-5">
            <app-section-heading [title]="item.title" [lead]="item.lead" />
            <a class="text-link" routerLink="/client-check"
              >See the app behind it<app-icon name="arrow_forward"
            /></a>
          </div>
          <app-client-check-frame><app-finding-list /></app-client-check-frame>
        </div>
      }
      @case ('rows') {
        <app-point-rows class="grow" [points]="item.points" />
      }
      @case ('cards') {
        <app-point-cards class="grow [--fit:15.625rem]" [points]="item.points" />
      }
      @case ('lists') {
        <div class="fit-grid grow gap-6 [--fit:18.75rem]">
          @for (list of item.lists; track $index) {
            <div class="overflow-hidden rounded-card border border-line bg-white">
              @if (list.title) {
                <h3 class="border-b border-line bg-tint px-6 py-5 text-[1.3125rem]">
                  {{ list.title }}
                </h3>
              }
              <ul class="px-6 py-2" [class]="list.title ? '' : 'fit-grid gap-x-8 [--fit:15rem]'">
                @for (entry of list.items; track entry) {
                  <li
                    class="border-t border-line py-3.5 text-[1.0625rem] leading-[1.45] font-medium text-body"
                    [class.first:border-t-0]="list.title"
                  >
                    {{ entry }}
                  </li>
                }
              </ul>
            </div>
          }
        </div>
      }
      @case ('ways') {
        <app-ways-to-work class="grow" [ways]="item.ways" />
      }
      @case ('versions') {
        <div
          class="grid grow gap-5 nav:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"
        >
          <app-version-check />
          <div class="flex flex-col items-start gap-3.5">
            <app-data-table
              class="w-full text-[1.0625rem]"
              [caption]="item.title"
              [captionHidden]="true"
              [head]="head"
              [rows]="versions"
            />
            <a class="text-link" [href]="policy.url"
              >{{ policy.title }}<app-icon name="arrow_forward"
            /></a>
          </div>
        </div>
      }
    }
  `,
  host: { class: 'flex flex-col gap-5' },
})
export class Exhibit {
  readonly content = input.required<ExhibitContent>();

  protected readonly policy = VERSION_POLICY;
  protected readonly head = ['Version', 'Fixes stop', 'Support ends', 'Paid extension'];
  protected readonly versions = PLATFORM_VERSIONS.map(({ version, fixes, ends, extended }) => [
    version,
    monthName(fixes),
    monthName(ends),
    extended ? `To ${monthName(extended)}` : 'Not offered',
  ]);
}
