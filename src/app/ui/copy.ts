import { Component, computed, input } from '@angular/core';

export interface CopyPart {
  readonly text: string;
  readonly placeholder: boolean;
}

/** Splits "Reply within [[response time]]" into plain and placeholder parts. */
export function parseCopy(value: string): CopyPart[] {
  return value
    .split(/(\[\[.*?\]\])/)
    .filter((text) => text !== '')
    .map((text) =>
      text.startsWith('[[')
        ? { text: `[${text.slice(2, -2)}]`, placeholder: true }
        : { text, placeholder: false },
    );
}

/**
 * Prints text from the content files. Facts that are still missing are written as [[like this]]
 * and stay highlighted on the page until somebody replaces them.
 */
@Component({
  selector: 'app-copy',
  template: `@for (part of parts(); track $index) {
    @if (part.placeholder) {
      <mark class="rounded-[3px] bg-placeholder px-1.5 py-px text-navy">{{ part.text }}</mark>
    } @else {
      {{ part.text }}
    }
  }`,
})
export class Copy {
  readonly value = input.required<string>();
  protected readonly parts = computed(() => parseCopy(this.value()));
}
