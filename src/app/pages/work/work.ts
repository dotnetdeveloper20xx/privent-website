import { Component } from '@angular/core';
import { CLIENT_GROUPS } from '../../content/work';
import { PageIntro } from '../../ui/page-intro';
import { Scene } from '../../ui/scene';

@Component({
  selector: 'app-work',
  imports: [PageIntro, Scene],
  templateUrl: './work.html',
})
export class Work {
  protected readonly groups = CLIENT_GROUPS;
}
