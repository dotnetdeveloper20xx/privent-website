import { DOCUMENT, inject, Service, signal } from '@angular/core';

/** What the website remembers in the browser. Each is a plain yes, and nothing is sent to us. */
type Fact = 'cookie-message-closed' | 'bot-met';

/** Remembers small facts between visits. The privacy notice lists them: keep the two in step. */
@Service()
export class VisitMemory {
  private readonly window = inject(DOCUMENT).defaultView;
  /** Known in this visit, also when the browser does not let us store anything. */
  private readonly known = signal<readonly Fact[]>([]);

  has(fact: Fact): boolean {
    return this.known().includes(fact) || this.stored(fact);
  }

  remember(fact: Fact): void {
    this.known.update((known) => [...known, fact]);
    try {
      this.window?.localStorage.setItem(fact, 'yes');
    } catch {
      // Storage is switched off, so it is forgotten after this visit.
    }
  }

  private stored(fact: Fact): boolean {
    try {
      return this.window?.localStorage.getItem(fact) === 'yes';
    } catch {
      return false;
    }
  }
}
