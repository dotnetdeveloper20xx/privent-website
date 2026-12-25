import { Component } from '@angular/core';
import { Band } from './band';

@Component({
  selector: 'app-self-check-band',
  imports: [Band],
  template: `
    <app-band
      tone="navy"
      title="How healthy is your platform? Answer six questions."
      text="You will see which areas deserve a closer look. No email address needed."
      link="/self-check"
      linkText="Take the self-check"
    />
  `,
})
export class SelfCheckBand {}
