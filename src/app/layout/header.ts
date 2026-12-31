import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { MAIN_NAV, SITE } from '../core/site';
import { Icon } from '../ui/icon';
import { Logo } from './logo';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, MatButton, Icon, Logo],
  templateUrl: './header.html',
  host: {
    role: 'banner',
    class: 'sticky top-0 z-10 block border-b border-line bg-white',
    '(keydown.escape)': 'close()',
  },
})
export class Header {
  protected readonly site = SITE;
  protected readonly nav = MAIN_NAV;
  protected readonly open = signal(false);

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationStart),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.close());
  }

  protected toggle(): void {
    this.open.update((open) => !open);
  }

  protected close(): void {
    this.open.set(false);
  }
}
