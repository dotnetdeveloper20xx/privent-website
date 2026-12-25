import { Component } from '@angular/core';
import { CREDENTIALS_NOTE } from '../../content/team';
import { SITE } from '../../core/site';
import { Badges } from '../../ui/badges';
import { Band } from '../../ui/band';
import { Copy } from '../../ui/copy';
import { Icon } from '../../ui/icon';
import { PageIntro } from '../../ui/page-intro';
import { People } from '../../ui/people';

@Component({
  selector: 'app-team',
  imports: [Badges, Band, Copy, Icon, PageIntro, People],
  templateUrl: './team.html',
})
export class Team {
  protected readonly credentialsNote = CREDENTIALS_NOTE;
  protected readonly youtube = SITE.youtube;
}
