import { Component } from '@angular/core';
import { PRIVACY, PRIVACY_UPDATED } from '../../content/privacy';
import { PageIntro } from '../../ui/page-intro';
import { PointRows } from '../../ui/point-rows';

@Component({
  selector: 'app-privacy',
  imports: [PageIntro, PointRows],
  template: `
    <app-page-intro
      title="How we look after your information"
      lead="We ask for very little, and use it only to answer you."
    />
    <section class="section">
      <h2 class="sr-only">Privacy notice</h2>
      <div class="wrap flex flex-col gap-4">
        <app-point-rows [points]="privacy" />
        <p class="text-muted">Last changed on {{ updated }}.</p>
      </div>
    </section>
  `,
})
export class Privacy {
  protected readonly privacy = PRIVACY;
  protected readonly updated = PRIVACY_UPDATED;
}
