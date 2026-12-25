import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
import { ARTICLES } from './content/articles';
import { SERVICE_AREAS } from './content/services';

/** Every page is rendered to HTML at build time, so any static host can serve the site. */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'services/:area',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    getPrerenderParams: async () => SERVICE_AREAS.map(({ slug }) => ({ area: slug })),
  },
  {
    path: 'blog/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    getPrerenderParams: async () => ARTICLES.map(({ slug }) => ({ slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
