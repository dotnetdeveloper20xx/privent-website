import { Component } from '@angular/core';

/** Shown after a form only when public/send.php says that the visitor gets a copy. */
@Component({
  selector: 'app-copy-note',
  template: `We have sent a copy to your email address. If you cannot see it, look in your spam
  folder.`,
  host: { class: 'block text-copy text-body' },
})
export class CopyNote {}
