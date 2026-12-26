import { ActivatedRouteSnapshot, CanMatchFn, Routes } from '@angular/router';
import { articleSummary, loadArticle } from './content/articles';
import { BANKS_PAGE, servicePage } from './content/service-pages';

const knownService: CanMatchFn = (_route, segments) => !!servicePage(segments[1]?.path);
const knownArticle: CanMatchFn = (_route, segments) => !!articleSummary(segments[1]?.path);

const serviceOf = (route: ActivatedRouteSnapshot) => servicePage(route.params['slug']);
const articleOf = (route: ActivatedRouteSnapshot) => articleSummary(route.params['slug']);

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    title: 'Idira (CyberArk) Consultants UK',
    data: {
      description:
        'Certified Idira (CyberArk) consultants for banks and regulated firms. We assess, upgrade, fix and run privileged access. Book an assessment.',
    },
  },
  {
    path: 'services',
    pathMatch: 'full',
    loadComponent: () => import('./pages/services/services').then((m) => m.Services),
    title: 'Idira (CyberArk) Consulting Services',
    data: {
      description:
        'Health checks, upgrades, Privilege Cloud migration, custom plugins and managed support for Idira (CyberArk), from certified engineers.',
    },
  },
  {
    path: 'services/:slug',
    canMatch: [knownService],
    loadComponent: () => import('./pages/service/service').then((m) => m.Service),
    title: (route) => serviceOf(route)?.pageTitle ?? 'Services',
    resolve: {
      service: serviceOf,
      description: (route: ActivatedRouteSnapshot) => serviceOf(route)?.description,
    },
  },
  {
    path: 'cyberark-for-banks',
    loadComponent: () => import('./pages/service/service').then((m) => m.Service),
    title: BANKS_PAGE.pageTitle,
    data: { service: BANKS_PAGE, description: BANKS_PAGE.description },
  },
  {
    path: 'cyberark-health-check-checklist',
    loadComponent: () => import('./pages/checklist/checklist').then((m) => m.Checklist),
    title: 'Idira (CyberArk) Health Check Checklist (PDF)',
    data: {
      description:
        'What to check on an Idira (CyberArk) platform, and how to tell whether each part is right. A two-page checklist from certified engineers. No sign-up.',
    },
  },
  {
    path: 'sample-report',
    loadComponent: () => import('./pages/sample-report/sample-report').then((m) => m.SampleReport),
    title: 'Sample Idira (CyberArk) Assessment Report',
    data: {
      description:
        'See what an Idira (CyberArk) assessment from PRiVENT looks like: findings, risks and a 90-day plan. An example report for a made-up company.',
    },
  },
  {
    path: 'work',
    loadComponent: () => import('./pages/work/work').then((m) => m.Work),
    title: 'Our Idira (CyberArk) Work: Banks and Global Brands',
    data: {
      description:
        'The banks, global brands and consultancies PRiVENT has worked with on Idira (CyberArk) and privileged access.',
    },
  },
  {
    path: 'how-we-work',
    loadComponent: () => import('./pages/how-we-work/how-we-work').then((m) => m.HowWeWork),
    title: 'How We Run an Idira (CyberArk) Project, Step by Step',
    data: {
      description:
        'Assess, design, build, hand over, operate. See what happens at each stage of an Idira (CyberArk) project with PRiVENT and what you keep at the end.',
    },
  },
  {
    path: 'team',
    loadComponent: () => import('./pages/team/team').then((m) => m.Team),
    title: 'Certified Idira (CyberArk) Engineers: Meet the Team',
    data: {
      description:
        'Meet the certified Idira (CyberArk) engineers who scope and deliver your work, led by founder Aamir Khan.',
    },
    resolve: {
      people: () => import('./content/team').then((m) => m.TEAM.filter(({ sample }) => !sample)),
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
    title: 'Idira (CyberArk) Blog: Expert Guides',
    data: {
      description:
        'Why CyberArk is now Idira, what existing clients can do, and how to upgrade, move and fix the platform. From a team of certified engineers.',
    },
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
    title: 'Idira (CyberArk) Self-Check: Six Quick Questions',
    data: {
      description:
        'Six quick questions show which parts of your Idira (CyberArk) platform need a closer look. No sign-up, and your answers stay on the page.',
    },
  },
  {
    path: 'assessment',
    loadComponent: () => import('./pages/assessment/assessment').then((m) => m.Assessment),
    title: 'Book an Idira (CyberArk) Assessment',
    data: {
      description:
        'Ask a certified specialist to review your Idira (CyberArk) setup and tell you what is working, what is not and what to fix first.',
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
