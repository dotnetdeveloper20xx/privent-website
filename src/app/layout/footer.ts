import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOOTER_NAV, SITE } from '../core/site';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="mt-[clamp(22px,3.4vw,44px)] bg-navy py-12 text-[#cdd5f2]">
      <div class="wrap flex flex-wrap justify-between gap-8">
        <div class="flex flex-[1_1_320px] flex-col gap-2.5">
          <strong class="text-[21px] text-white">{{ site.name }}</strong>
          <p class="max-w-[40ch]">
            Idira and CyberArk specialists, based in Milton Keynes and working across the UK and
            Europe.
          </p>
        </div>
        <nav aria-label="Footer" class="grid flex-[1_1_280px] grid-cols-2 gap-x-10">
          @for (item of nav; track item.path) {
            <a [routerLink]="item.path" [class]="link">{{ item.label }}</a>
          }
        </nav>
        <address class="flex flex-col items-start not-italic">
          <a [href]="'mailto:' + site.email" [class]="link">{{ site.email }}</a>
          <a [href]="site.phoneHref" [class]="link">{{ site.phone }}</a>
          <a [href]="site.youtube" [class]="link">YouTube</a>
          <span>{{ site.address }}</span>
        </address>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly nav = FOOTER_NAV;
  protected readonly link =
    'inline-flex min-h-11 items-center text-white underline underline-offset-4 hover:no-underline';
}
