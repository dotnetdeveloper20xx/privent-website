import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { APP_SCREENS, EXAMPLE_NOTE, TOOL_PROMISES } from '../../content/client-check';
import { Icon } from '../../ui/icon';

/** Our app, shown with pictures of its main screens. */
@Component({
  selector: 'app-client-check',
  imports: [Icon, MatButton, NgOptimizedImage, RouterLink, Tab, TabList, TabPanel, Tabs],
  templateUrl: './client-check.html',
})
export class ClientCheck {
  protected readonly screens = APP_SCREENS;
  protected readonly note = EXAMPLE_NOTE;
  protected readonly selected = signal<string | undefined>(APP_SCREENS[0].title);
  protected readonly promises = TOOL_PROMISES;
}
