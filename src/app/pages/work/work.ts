import { Component, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { CLIENT_GROUPS } from '../../content/work';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { Scene } from '../../ui/scene';

/** Everybody we have worked with on one wall of names. Pick a kind of organisation to find its names. */
@Component({
  selector: 'app-work',
  imports: [Icon, MatButton, PageIntro, RouterLink, Scene],
  templateUrl: './work.html',
})
export class Work {
  protected readonly groups = CLIENT_GROUPS;
  protected readonly clients = CLIENT_GROUPS.flatMap((group) =>
    group.clients.map((client) => ({ ...client, group })),
  );

  /** Title of the group that stands out. Without one, every name does. */
  protected readonly picked = signal<string | undefined>(undefined);

  protected pick(title: string): void {
    this.picked.update((picked) => (picked === title ? undefined : title));
  }
}
