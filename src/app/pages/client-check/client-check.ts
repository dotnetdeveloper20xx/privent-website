import { Component } from '@angular/core';
import { TOOL_PROMISES } from '../../content/client-check';
import { ClosingPanel } from '../../ui/closing-panel';
import { Icon } from '../../ui/icon';
import { ScreenTour } from './screen-tour';

/** Our app, shown with pictures of its main screens. */
@Component({
  selector: 'app-client-check',
  imports: [ClosingPanel, Icon, ScreenTour],
  templateUrl: './client-check.html',
})
export class ClientCheck {
  protected readonly promises = TOOL_PROMISES;
}
