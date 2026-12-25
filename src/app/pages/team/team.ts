import { Component } from '@angular/core';
import { Certifications } from '../../ui/certifications';
import { PageIntro } from '../../ui/page-intro';
import { People } from '../../ui/people';

@Component({
  selector: 'app-team',
  imports: [Certifications, PageIntro, People],
  templateUrl: './team.html',
})
export class Team {}
