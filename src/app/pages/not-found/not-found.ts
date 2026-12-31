import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { PageIntro } from '../../ui/page-intro';

@Component({
  selector: 'app-not-found',
  imports: [MatButton, PageIntro, RouterLink],
  template: `
    <app-page-intro
      title="We could not find that page"
      lead="It may have moved when we updated the website. The menu above will take you to everything we have."
    >
      <a matButton="filled" class="on-dark" routerLink="/">Go to the home page</a>
    </app-page-intro>
  `,
})
export class NotFound {}
