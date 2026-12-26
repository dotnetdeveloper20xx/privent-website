import { Component, input } from '@angular/core';

/**
 * A table whose first cell in each row is the heading of the row. Where there is little room each row
 * becomes a block with the column name beside every value. The roles keep it a table for screen
 * readers when the layout changes.
 */
@Component({
  selector: 'app-data-table',
  template: `
    <table role="table" class="w-full text-left @max-xl:block">
      <caption
        class="text-left font-bold text-navy @max-xl:block"
        [class]="captionHidden() ? 'sr-only' : 'px-5 py-3.5'"
      >
        {{
          caption()
        }}
      </caption>
      <thead role="rowgroup" class="navy-field text-white @max-xl:sr-only">
        <tr role="row">
          @for (cell of head(); track $index) {
            @if (cell) {
              <th role="columnheader" scope="col" class="px-5 py-3.5 font-semibold">{{ cell }}</th>
            } @else {
              <td role="cell"></td>
            }
          }
        </tr>
      </thead>
      <tbody role="rowgroup" class="@max-xl:block">
        @for (row of rows(); track $index) {
          <tr
            role="row"
            class="border-t border-line align-top @max-xl:flex @max-xl:flex-col @max-xl:gap-1.5 @max-xl:px-5 @max-xl:py-4"
          >
            @for (cell of row; track $index) {
              @if ($first) {
                <th role="rowheader" scope="row" class="font-bold text-navy @xl:px-5 @xl:py-3.5">
                  {{ cell }}
                </th>
              } @else {
                <td
                  role="cell"
                  class="text-body [overflow-wrap:anywhere] @max-xl:grid @max-xl:grid-cols-[4fr_7fr] @max-xl:gap-3 @xl:px-5 @xl:py-3.5"
                >
                  <span aria-hidden="true" class="text-muted @xl:hidden">{{ head()[$index] }}</span>
                  <span>{{ cell }}</span>
                </td>
              }
            }
          </tr>
        }
      </tbody>
    </table>
  `,
  host: { class: '@container block overflow-hidden rounded-card border border-line bg-white' },
})
export class DataTable {
  readonly caption = input.required<string>();
  /** For a table that already has a visible heading above it. */
  readonly captionHidden = input(false);
  readonly head = input.required<readonly string[]>();
  readonly rows = input.required<readonly (readonly string[])[]>();
}
