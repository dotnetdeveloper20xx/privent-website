import { Point } from './point';

/** What a client keeps at the end of an engagement. */
export const HANDOVER_PACK: readonly Point[] = [
  { title: 'Approved design', text: 'What was built, and why', icon: 'description' },
  { title: 'Test records', text: 'What was checked before go-live', icon: 'task_alt' },
  { title: 'Runbooks', text: 'How your team runs it from here', icon: 'menu_book' },
  { title: 'Audit evidence', text: 'Who approved each change', icon: 'fact_check' },
];
