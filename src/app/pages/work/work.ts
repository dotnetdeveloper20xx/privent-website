import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLIENT_GROUPS } from '../../content/work';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { Scene } from '../../ui/scene';

@Component({
  selector: 'app-work',
  imports: [Icon, PageIntro, RouterLink, Scene],
  templateUrl: './work.html',
})
export class Work {
  protected readonly groups = CLIENT_GROUPS;
}
