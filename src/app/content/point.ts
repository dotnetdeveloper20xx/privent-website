import { IconName } from '../ui/icons';

/** The building block of most sections: a short title and a sentence or two. */
export interface Point {
  readonly title: string;
  readonly text: string;
  readonly icon?: IconName;
}
