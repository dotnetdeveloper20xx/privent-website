import { Tab, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { NgOptimizedImage } from '@angular/common';
import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { APP_SCREENS, EXAMPLE_NOTE } from '../../content/client-check';
import { Icon } from '../../ui/icon';

/** How long each picture stays when they change by themselves. */
const SECONDS_PER_SCREEN = 7;
/** A shorter movement of the finger is not a swipe. */
const SWIPE_PIXELS = 50;

/**
 * The pictures of the app. Choose one with the buttons, the arrows or a swipe. They also change
 * by themselves until the visitor does any of that. Pointing at them, or tabbing to them, holds them still.
 */
@Component({
  selector: 'app-screen-tour',
  imports: [Icon, NgOptimizedImage, Tab, TabList, TabPanel, Tabs],
  templateUrl: './screen-tour.html',
  host: {
    class: 'section block',
    '(mouseenter)': 'held.set(true)',
    '(mouseleave)': 'held.set(false)',
    '(focusin)': 'held.set(true)',
    '(focusout)': 'held.set(false)',
  },
})
export class ScreenTour {
  protected readonly screens = APP_SCREENS;
  protected readonly note = EXAMPLE_NOTE;

  protected readonly arrow =
    'grid size-14 cursor-pointer place-items-center rounded-full bg-brand text-white shadow-[0_8px_20px_rgb(24_35_93/0.2)] transition-colors hover:bg-navy max-nav:justify-self-center nav:sticky nav:top-[45vh] nav:mt-40 nav:self-start';

  protected readonly selected = signal<string | undefined>(APP_SCREENS[0].title);
  protected readonly position = computed(() =>
    APP_SCREENS.findIndex(({ title }) => title === this.selected()),
  );

  /** Not for people who asked their device for less movement. */
  protected readonly canPlay = signal(false);
  protected readonly playing = signal(false);
  protected readonly held = signal(false);
  private touchStart = 0;

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      this.canPlay.set(true);
      this.playing.set(true);
      const timer = setInterval(() => {
        if (this.playing() && !this.held()) {
          this.step(1);
        }
      }, SECONDS_PER_SCREEN * 1000);
      destroyed.onDestroy(() => clearInterval(timer));
    });
  }

  protected choose(title: string | undefined): void {
    if (title !== this.selected()) {
      this.playing.set(false);
      this.selected.set(title);
    }
  }

  protected move(steps: number): void {
    this.playing.set(false);
    this.step(steps);
  }

  protected touch(event: TouchEvent): void {
    this.touchStart = event.changedTouches[0].clientX;
  }

  protected release(event: TouchEvent): void {
    const distance = event.changedTouches[0].clientX - this.touchStart;
    if (Math.abs(distance) > SWIPE_PIXELS) {
      this.move(distance < 0 ? 1 : -1);
    }
  }

  private step(steps: number): void {
    const next = (this.position() + steps + APP_SCREENS.length) % APP_SCREENS.length;
    this.selected.set(APP_SCREENS[next].title);
  }
}
