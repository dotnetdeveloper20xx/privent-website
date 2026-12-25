import { Tab, TabContent, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, signal } from '@angular/core';
import {
  ACCESS_METRICS,
  APP_HINT,
  CONNECTORS,
  FINDINGS,
  GOOD_TO_KNOW,
  REPORTS,
  VERSIONS,
} from '../../content/client-check';
import { ClientCheckFrame } from '../../ui/client-check-frame';
import { MetricCard } from '../../ui/metric-card';
import { PageIntro } from '../../ui/page-intro';
import { Severity } from '../../ui/severity';

@Component({
  selector: 'app-client-check',
  imports: [
    ClientCheckFrame,
    MetricCard,
    PageIntro,
    Severity,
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
    { value: 'access', label: 'Accounts and Safes' },
    { value: 'health', label: 'System health' },
    { value: 'fix', label: 'Fix first' },
    { value: 'reports', label: 'Reports' },
  ] as const;
  protected readonly selected = signal<string | undefined>('access');

  protected readonly accessMetrics = ACCESS_METRICS;
  protected readonly connectors = CONNECTORS;
  protected readonly versions = VERSIONS;
  protected readonly mostVersions = Math.max(...VERSIONS.map(({ count }) => count));
  protected readonly goodToKnow = GOOD_TO_KNOW;
  protected readonly findings = FINDINGS;
  protected readonly reports = REPORTS;

  protected readonly hint = APP_HINT;
}
