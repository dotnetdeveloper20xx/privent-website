import { Component } from '@angular/core';
import { ABOUT } from '../../content/about';
import { PageIntro } from '../../ui/page-intro';
import { PointRows } from '../../ui/point-rows';

@Component({
  selector: 'app-about',
  imports: [PageIntro, PointRows],
  template: `
    <app-page-intro
      title="About us"
      lead="A UK team that makes privileged access easy to use and hard to abuse."
    />
    <section class="section">
      <h2 class="sr-only">About PRiVENT</h2>
      <div class="wrap"><app-point-rows [points]="about" /></div>
    </section>
  `,
})
export class About {
  protected readonly about = ABOUT;
}
