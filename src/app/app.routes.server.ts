import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
import { ARTICLES } from './content/articles';
import { SERVICE_PAGES } from './content/service-pages';

/** Every page is rendered to HTML at build time, so any static host can serve the site. */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'services/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    getPrerenderParams: async () => SERVICE_PAGES.map(({ slug }) => ({ slug })),
  },
  {
    path: 'blog/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    getPrerenderParams: async () => ARTICLES.map(({ slug }) => ({ slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
