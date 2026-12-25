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
    data: {
      description:
        'Certified Idira (CyberArk) specialists. We design, repair, upgrade and operate privileged access for banks and other regulated organisations.',
    },
  },
  { path: 'services', pathMatch: 'full', redirectTo: `services/${SERVICE_AREAS[0].slug}` },
  {
    path: 'services/:area',
    canMatch: [knownArea],
    loadComponent: () => import('./pages/services/services').then((m) => m.Services),
    title: (route) => areaOf(route)?.title ?? 'Services',
    resolve: { description: (route: ActivatedRouteSnapshot) => areaOf(route)?.summary },
  },
  {
    path: 'work',
    loadComponent: () => import('./pages/work/work').then((m) => m.Work),
    title: 'Our work',
    data: {
      description:
        'The banks, global brands and consultancies PRiVENT has worked with on privileged access.',
    },
  },
  {
    path: 'how-we-work',
    loadComponent: () => import('./pages/how-we-work/how-we-work').then((m) => m.HowWeWork),
    title: 'How we work',
    data: {
      description:
        'Assess, design, build and test, hand over, operate: what happens at each stage of a PRiVENT engagement and what you receive.',
    },
  },
  {
    path: 'team',
    loadComponent: () => import('./pages/team/team').then((m) => m.Team),
    title: 'Team',
    data: {
      description: 'Meet the certified CyberArk specialists who scope and deliver the work.',
    },
  },
  {
    path: 'client-check',
    loadComponent: () => import('./pages/client-check/client-check').then((m) => m.ClientCheck),
    title: 'PRiVENT Client Check',
    data: {
      description:
        'PRiVENT Client Check: our own safe, read-only tool for assessing an Idira Privilege Cloud setup.',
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
    title: 'How healthy is your platform?',
    data: {
      description:
        'Six quick questions that show which parts of your Idira (CyberArk) platform deserve a closer look.',
    },
  },
  {
    path: 'assessment',
    loadComponent: () => import('./pages/assessment/assessment').then((m) => m.Assessment),
    title: 'Request an assessment',
    data: {
      description:
        'Ask a specialist to review your Idira (CyberArk) setup and tell you what to fix first.',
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
