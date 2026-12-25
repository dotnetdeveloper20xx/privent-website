import { Component } from '@angular/core';
import { CLIENT_GROUPS, PROJECT_STORIES, SECTORS } from '../../content/work';
import { Band } from '../../ui/band';
import { Copy } from '../../ui/copy';
import { PageIntro } from '../../ui/page-intro';
import { PointCards } from '../../ui/point-cards';
import { SectionHeading } from '../../ui/section-heading';

@Component({
  selector: 'app-work',
  imports: [Band, Copy, PageIntro, PointCards, SectionHeading],
  templateUrl: './work.html',
})
export class Work {
  protected readonly groups = CLIENT_GROUPS;
  protected readonly sectors = SECTORS;
  protected readonly stories = PROJECT_STORIES;
}
