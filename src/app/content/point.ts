import { IconName } from '../ui/icons';

/** The building block of most sections: a short title and a sentence or two. */
export interface Point {
  readonly title: string;
  /** May contain [[placeholders]] for facts that still have to be supplied. */
  readonly text: string;
  readonly icon?: IconName;
}
