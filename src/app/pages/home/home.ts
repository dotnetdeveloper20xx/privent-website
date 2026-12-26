import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { NgOptimizedImage } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MAP, SITUATIONS } from '../../content/situations';
import { CERTIFICATIONS } from '../../content/team';
import { CLIENT_GROUPS } from '../../content/work';
import { Icon } from '../../ui/icon';
import { Reveals } from '../../ui/reveals';
import { PlatformMap } from './platform-map';

const NODES = [...MAP.people, ...MAP.platform, ...MAP.systems];

/** Starts from the visitor's situation. The answer is beside the list, on the same screen. */
@Component({
  selector: 'app-home',
  imports: [
    Icon,
    MatButton,
    NgOptimizedImage,
    PlatformMap,
    Reveals,
    RouterLink,
    Tab,
    TabList,
    TabPanel,
    Tabs,
  ],
  templateUrl: './home.html',
  host: { class: 'calm' },
})
export class Home {
  protected readonly situations = SITUATIONS.map((item) => ({
    ...item,
    /** The words on the map, as text. */
    looks: NODES.flatMap(({ part, label }) => {
      const text = item.marks[part];
      return text ? [{ label, text }] : [];
    }),
  }));
  protected readonly selected = signal<string | undefined>(SITUATIONS[0].slug);
  protected readonly current = computed(
    () => this.situations.find(({ slug }) => slug === this.selected()) ?? this.situations[0],
  );
  protected readonly certifications = CERTIFICATIONS;
  protected readonly clients = CLIENT_GROUPS.flatMap(({ clients }) => clients).length;
}
