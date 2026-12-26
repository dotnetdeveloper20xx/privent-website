import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-self-check-band',
  imports: [MatButton, RouterLink],
  template: `
    <section class="section">
      <div class="wrap">
        <div
          class="light-field flex flex-wrap items-center justify-between gap-x-7 gap-y-4 rounded-panel p-[clamp(20px,2.6vw,34px)]"
        >
          <div class="flex min-w-0 flex-[1_1_440px] flex-col gap-3">
            <h2>How healthy is your platform? Answer six questions.</h2>
            <p class="max-w-[54ch] text-lg text-body">
              You will see which areas deserve a closer look. No email address needed.
            </p>
          </div>
          <a matButton="filled" routerLink="/self-check">Take the self-check</a>
        </div>
      </div>
    </section>
  `,
})
export class SelfCheckBand {}
