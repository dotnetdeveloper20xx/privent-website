import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { CLIENT_GROUPS, PROJECTS } from '../../content/work';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { Scene } from '../../ui/scene';

/** The kinds of work we do, one large and the others on a shelf below it, and everybody we did it for. */
@Component({
  selector: 'app-work',
  imports: [Icon, MatButton, PageIntro, RouterLink, Scene, Tab, TabList, TabPanel, Tabs],
  templateUrl: './work.html',
})
export class Work {
  protected readonly projects = PROJECTS;
  protected readonly groups = CLIENT_GROUPS;
  protected readonly selected = signal<string | undefined>(PROJECTS[0].slug);
}
