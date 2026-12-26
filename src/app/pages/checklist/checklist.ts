import { Component, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { CHECK_COUNT, CHECKLIST, FIX_ORDER } from '../../content/checklist';
import { SITE } from '../../core/site';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';

/** The health check checklist. Printing this page gives the two-page PDF, see scripts/downloads.mjs. */
@Component({
  selector: 'app-checklist',
  imports: [Icon, MatButton, PageIntro, RouterLink],
  templateUrl: './checklist.html',
})
export class Checklist {
  protected readonly site = SITE;
  protected readonly areas = CHECKLIST;
  protected readonly count = CHECK_COUNT;
  protected readonly order = FIX_ORDER;
  /** Whether each check says how to tell if it is right. Print always does. */
  protected readonly explained = signal(false);
}
