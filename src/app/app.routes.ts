import { ActivatedRouteSnapshot, CanMatchFn, Routes } from '@angular/router';
import { articleSummary, loadArticle } from './content/articles';
import { SERVICE_AREAS, serviceArea } from './content/services';

const knownArea: CanMatchFn = (_route, segments) => !!serviceArea(segments[1]?.path);
const knownArticle: CanMatchFn = (_route, segments) => !!articleSummary(segments[1]?.path);

const areaOf = (route: ActivatedRouteSnapshot) => serviceArea(route.params['area']);
const articleOf = (route: ActivatedRouteSnapshot) => articleSummary(route.params['slug']);

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    title: 'CyberArk Consultants UK | Idira Specialists',
    data: {
      description:
        'Certified CyberArk (Idira) consultants for banks and regulated firms. We assess, upgrade, fix and run privileged access. Book an assessment.',
    },
  },
  { path: 'services', pathMatch: 'full', redirectTo: `services/${SERVICE_AREAS[0].slug}` },
  {
    path: 'services/:area',
    canMatch: [knownArea],
    loadComponent: () => import('./pages/services/services').then((m) => m.Services),
    title: (route) => areaOf(route)?.pageTitle ?? 'Services',
    resolve: { description: (route: ActivatedRouteSnapshot) => areaOf(route)?.description },
  },
  {
    path: 'work',
    loadComponent: () => import('./pages/work/work').then((m) => m.Work),
    title: 'Our CyberArk Work: Banks and Global Brands',
    data: {
      description:
        'The banks, global brands and consultancies PRiVENT has worked with on CyberArk (Idira) and privileged access.',
    },
  },
  {
    path: 'how-we-work',
    loadComponent: () => import('./pages/how-we-work/how-we-work').then((m) => m.HowWeWork),
    title: 'How We Run a CyberArk Project, Step by Step',
    data: {
      description:
        'Assess, design, build, hand over, operate. See what happens at each stage of a CyberArk project with PRiVENT and what you keep at the end.',
    },
  },
  {
    path: 'team',
    loadComponent: () => import('./pages/team/team').then((m) => m.Team),
    title: 'Certified CyberArk Engineers: Meet the Team',
    data: {
      description:
        'Meet the certified CyberArk (Idira) engineers who scope and deliver your work, led by founder Aamir Khan.',
    },
  },
  {
    path: 'client-check',
    loadComponent: () => import('./pages/client-check/client-check').then((m) => m.ClientCheck),
    title: 'Client Check: Our Privilege Cloud Review Tool',
    data: {
      description:
        'Client Check is our own read-only tool for reviewing a Privilege Cloud setup. It never changes a setting or retrieves a password.',
    },
  },
  {
    path: 'blog',
    pathMatch: 'full',
    loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog),
    title: 'Blog',
    data: { description: 'Practical notes on running Idira and CyberArk well.' },
  },
  {
    path: 'blog/:slug',
    canMatch: [knownArticle],
    loadComponent: () => import('./pages/blog/article').then((m) => m.ArticlePage),
    title: (route) => articleOf(route)?.title ?? 'Blog',
    resolve: {
      article: (route: ActivatedRouteSnapshot) => loadArticle(route.params['slug']),
      description: (route: ActivatedRouteSnapshot) => articleOf(route)?.summary,
    },
  },
  {
    path: 'self-check',
    loadComponent: () => import('./pages/self-check/self-check').then((m) => m.SelfCheck),
    title: 'CyberArk Self-Check: Six Quick Questions',
    data: {
      description:
        'Six quick questions show which parts of your CyberArk (Idira) platform need a closer look. No sign-up, and your answers stay on the page.',
    },
  },
  {
    path: 'assessment',
    loadComponent: () => import('./pages/assessment/assessment').then((m) => m.Assessment),
    title: 'Book a CyberArk Assessment',
    data: {
      description:
        'Ask a certified specialist to review your CyberArk (Idira) setup and tell you what is working, what is not and what to fix first.',
    },
  },

  {
    path: 'privacy',
    loadComponent: () => import('./pages/privacy/privacy').then((m) => m.Privacy),
    title: 'Privacy',
    data: { description: 'What PRiVENT collects through this website, why, and your rights.' },
  },

  // Addresses used by the previous website.
  { path: 'about', redirectTo: 'team' },
  { path: 'contact-us', redirectTo: 'assessment' },
  { path: 'customers', redirectTo: 'work' },
  { path: 'projects', redirectTo: 'work' },
  { path: 'media', redirectTo: 'blog' },
  { path: 'blog-list', redirectTo: 'blog' },

  // Rendered to /404/index.html, for the web host to use as its error page.
  ...['404', '**'].map((path) => ({
    path,
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
    title: 'Page not found',
    data: { noindex: true, description: 'This page does not exist.' },
  })),
];
