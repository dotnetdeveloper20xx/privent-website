import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MapItem, PLATFORM_MAP } from '../../content/home';
import { SERVICE_AREAS } from '../../content/services';
import { Icon } from '../../ui/icon';

/** A drawing of the platform, with a numbered pin where each of our services does its work. */
@Component({
  selector: 'app-platform-map',
  imports: [Icon, RouterLink],
  templateUrl: './platform-map.html',
  host: { class: 'grid gap-6 nav:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] nav:gap-10' },
})
export class PlatformMap {
  protected readonly areas = SERVICE_AREAS;
  protected readonly columns: readonly { title: string; items: readonly MapItem[] }[] = [
    { title: 'Who needs access', items: PLATFORM_MAP.people },
    { title: 'What they reach', items: PLATFORM_MAP.systems },
  ];
  protected readonly platform = PLATFORM_MAP.platform;

  /** The service the visitor is pointing at, so its pin stands out on the drawing. */
  protected readonly active = signal<number | undefined>(undefined);

  protected pin(number: number): string {
    const state =
      this.active() === number ? 'bg-brand text-white scale-125' : 'bg-white text-brand';
    return `grid size-8 place-items-center rounded-full border-2 border-brand font-bold transition-[scale,background-color,color] ${state}`;
  }
}
