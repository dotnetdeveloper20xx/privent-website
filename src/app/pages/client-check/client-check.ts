import { Tab, TabContent, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import {
  ACCESS_METRICS,
  AVAILABILITY,
  CONNECTORS,
  FINDINGS,
  GOOD_TO_KNOW,
  LOOKS_AT,
  REPORTS,
  REVIEW_STEPS,
  SAFETY,
  VERSIONS,
} from '../../content/client-check';
import { Band } from '../../ui/band';
import { ClientCheckFrame } from '../../ui/client-check-frame';
import { Copy } from '../../ui/copy';
import { MetricCard } from '../../ui/metric-card';
import { PageIntro } from '../../ui/page-intro';
import { PointCards } from '../../ui/point-cards';
import { SectionHeading } from '../../ui/section-heading';
import { Severity } from '../../ui/severity';

@Component({
  selector: 'app-client-check',
  imports: [
    Band,
    ClientCheckFrame,
    Copy,
    MatButton,
    MetricCard,
    PageIntro,
    PointCards,
    RouterLink,
    SectionHeading,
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

  protected readonly looksAt = LOOKS_AT;
  protected readonly steps = REVIEW_STEPS;
  protected readonly safety = SAFETY;
  protected readonly availability = AVAILABILITY;
}
