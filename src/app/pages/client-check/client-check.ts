import { Tab, TabContent, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, signal } from '@angular/core';
import {
  ACCESS_METRICS,
  CONNECTORS,
  GOOD_TO_KNOW,
  REPORTS,
  TOOL_REASONS,
  VERSIONS,
} from '../../content/client-check';
import { ClientCheckFrame } from '../../ui/client-check-frame';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { FindingList } from '../../ui/finding-list';
import { Icon } from '../../ui/icon';
import { MetricCard } from '../../ui/metric-card';
import { PointCards } from '../../ui/point-cards';

@Component({
  selector: 'app-client-check',
  imports: [
    ClientCheckFrame,
    FindingList,
    Icon,
    MatButton,
    MetricCard,
    PointCards,
    RouterLink,
    Tab,
    TabContent,
    TabList,
    TabPanel,
    Tabs,
  ],
  templateUrl: './client-check.html',
})
export class ClientCheck {
  protected readonly tabs = [
    { value: 'access', label: 'Accounts and Safes', icon: 'lock' },
    { value: 'health', label: 'System health', icon: 'dns' },
    { value: 'fix', label: 'Fix first', icon: 'construction' },
    { value: 'reports', label: 'Reports', icon: 'description' },
  ] as const;
  protected readonly selected = signal<string | undefined>('access');

  protected readonly accessMetrics = ACCESS_METRICS;
  protected readonly connectors = CONNECTORS;
  protected readonly versions = VERSIONS;
  protected readonly mostVersions = Math.max(...VERSIONS.map(({ count }) => count));
  protected readonly goodToKnow = GOOD_TO_KNOW;
  protected readonly reports = REPORTS;

  protected readonly reasons = TOOL_REASONS;
}
