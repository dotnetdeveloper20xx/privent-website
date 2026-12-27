import { Component, input } from '@angular/core';
import { Stage } from '../../content/how-we-work';
import { Icon } from '../../ui/icon';
import { StageExample } from './stage-example';

/** One stage of our work: what happens in it, and an example of what the client receives. */
@Component({
  selector: 'app-stage-panel',
  imports: [Icon, StageExample],
  template: `
    <div class="flex flex-col gap-4">
      <h3 class="text-[clamp(1.75rem,2.6vw,2.375rem)] leading-tight">{{ stage().title }}</h3>
      <p class="max-w-[62ch] text-[1.25rem] leading-snug text-body">{{ stage().text }}</p>
      <div class="flex flex-col gap-2">
        <h4 class="font-bold">What we pay attention to</h4>
        <ul class="flex flex-col gap-2">
          @for (item of stage().attention; track item) {
            <li class="flex gap-2.5 text-[1.25rem] leading-[1.4] text-body">
              <app-icon class="text-brand" name="check_circle" />{{ item }}
            </li>
          }
        </ul>
      </div>
      <dl class="mt-auto grid gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-2">
        <div>
          <dt class="font-bold">What we need from you</dt>
          <dd class="text-[1.125rem] text-body">{{ stage().need }}</dd>
        </div>
        <div>
          <dt class="font-bold">It is finished when</dt>
          <dd class="text-[1.125rem] text-body">{{ stage().done }}</dd>
        </div>
      </dl>
    </div>
    <app-stage-example [title]="stage().deliverable" [example]="stage().example" />
  `,
  host: { class: 'grid gap-x-10 gap-y-6 nav:grid-cols-2' },
})
export class StagePanel {
  readonly stage = input.required<Stage>();
}
