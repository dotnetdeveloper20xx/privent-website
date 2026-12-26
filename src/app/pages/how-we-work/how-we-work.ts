import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import {
  CHANGE_EXAMPLE,
  INCIDENT_EXAMPLE,
  PROMISES,
  STAGES,
  SUPPORT_PRIORITIES,
  WAYS_TO_WORK,
} from '../../content/how-we-work';
import { Icon } from '../../ui/icon';
import { IconName } from '../../ui/icons';
import { PageIntro } from '../../ui/page-intro';
import { Severity, SeverityBar } from '../../ui/severity';
import { WaysToWork } from '../../ui/ways-to-work';
import { StageExample } from './stage-example';
import { StagePanel } from './stage-panel';

interface WorkTab {
  /** Name in the address, so that a link with this fragment opens the tab. */
  readonly value: string;
  readonly label: string;
  /** Small line above the label. */
  readonly group: string;
  readonly icon: IconName;
  /** How far along the five stages, from 0 to 1. The colour follows it. */
  readonly stage?: number;
}

const TOGETHER = 'Working with us';

/** The five stages and the way we work together, in one row of tabs. */
@Component({
  selector: 'app-how-we-work',
  imports: [
    Icon,
    PageIntro,
    Severity,
    SeverityBar,
    StageExample,
    StagePanel,
    Tab,
    TabList,
    TabPanel,
    Tabs,
    WaysToWork,
  ],
  templateUrl: './how-we-work.html',
})
export class HowWeWork {
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);

  protected readonly stages = STAGES;
  protected readonly ways = WAYS_TO_WORK;
  protected readonly promises = PROMISES;
  protected readonly change = CHANGE_EXAMPLE;
  protected readonly priorities = SUPPORT_PRIORITIES;
  protected readonly incident = INCIDENT_EXAMPLE;

  protected readonly tabs: readonly WorkTab[] = [
    ...STAGES.map(({ title, icon }, index) => ({
      value: title,
      label: title,
      group: `Stage ${index + 1}`,
      icon,
      stage: index / (STAGES.length - 1),
    })),
    { value: 'ways', label: 'How much we do', group: TOGETHER, icon: 'person' },
    { value: 'promises', label: 'Our promises', group: TOGETHER, icon: 'verified_user' },
    { value: 'priorities', label: 'Urgent problems', group: TOGETHER, icon: 'update' },
  ];

  /** The tab in the address, otherwise the first stage. */
  protected readonly selected = linkedSignal<string | undefined>(
    () => (this.tabs.find(({ value }) => value === this.fragment()) ?? this.tabs[0]).value,
  );

  protected readonly panel =
    'flex flex-col gap-5 p-[clamp(18px,2.4vw,34px)] outline-offset-[-4px]! [grid-area:1/1] inert:invisible max-nav:inert:hidden [&>:last-child]:grow';
}
