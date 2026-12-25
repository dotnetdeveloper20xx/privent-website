import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Exhibit as ExhibitContent } from '../../content/service-details';
import { monthName, PLATFORM_VERSIONS, VERSION_POLICY } from '../../content/versions';
import { ClientCheckFrame } from '../../ui/client-check-frame';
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
    <app-section-heading [title]="item.title" [lead]="item.lead" />
    @switch (item.kind) {
      @case ('findings') {
        <app-client-check-frame><app-finding-list /></app-client-check-frame>
        <a class="text-link self-start" routerLink="/sample-report"
          >Read a full sample report<app-icon name="arrow_forward"
        /></a>
      }
      @case ('rows') {
        <app-point-rows [points]="item.points" />
      }
      @case ('cards') {
        <app-point-cards class="[--fit:250px]" [points]="item.points" />
      }
      @case ('lists') {
        <div class="fit-grid gap-6 [--fit:300px]">
          @for (list of item.lists; track $index) {
            <div class="overflow-hidden rounded-card border border-line bg-white">
              @if (list.title) {
                <h3 class="navy-field px-6 py-5 text-[21px] text-white">{{ list.title }}</h3>
              }
              <ul class="px-6 py-2" [class]="list.title ? '' : 'fit-grid gap-x-8 [--fit:240px]'">
                @for (entry of list.items; track entry) {
                  <li
                    class="border-t border-line py-3.5 text-[17px] leading-[1.45] font-medium text-body"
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
        <app-ways-to-work [ways]="item.ways" />
      }
      @case ('versions') {
        <app-version-check />
        <div class="card overflow-hidden p-0!">
          <table class="w-full text-left text-[17px]">
            <caption class="sr-only">
              {{
                item.title
              }}
            </caption>
            <thead class="navy-field text-white">
              <tr>
                @for (cell of head; track cell) {
                  <th scope="col" class="px-[clamp(12px,2.4vw,30px)] py-4 font-semibold">
                    {{ cell }}
                  </th>
                }
              </tr>
            </thead>
            <tbody>
              @for (row of versions; track row.version) {
                <tr class="border-t border-line">
                  <th scope="row" class="px-[clamp(12px,2.4vw,30px)] py-3.5 font-bold">
                    {{ row.version }}
                  </th>
                  <td class="px-[clamp(12px,2.4vw,30px)] py-3.5 text-body">{{ row.ends }}</td>
                  <td class="px-[clamp(12px,2.4vw,30px)] py-3.5 text-body">{{ row.extension }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <a class="text-link self-start" [href]="policy.url"
          >{{ policy.title }}<app-icon name="arrow_forward"
        /></a>
      }
    }
  `,
  host: { id: 'exhibit', class: 'flex flex-col gap-7' },
})
export class Exhibit {
  readonly content = input.required<ExhibitContent>();

  protected readonly policy = VERSION_POLICY;
  protected readonly head = ['Version', 'Support ends', 'Paid extension'];
  protected readonly versions = PLATFORM_VERSIONS.map(({ version, ends, extended }) => ({
    version,
    ends: monthName(ends),
    extension: extended ? `To ${monthName(extended)}` : 'Not offered',
  }));
}
