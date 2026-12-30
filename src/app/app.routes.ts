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
    title: 'IDIRA (CyberArk) Consultants UK',
    data: {
      description:
        'Certified IDIRA (CyberArk) consultants for some of the UK’s most respected organisations. We assess, upgrade, fix and run privileged access.',
    },
  },
  {
    path: 'services',
    pathMatch: 'full',
    loadComponent: () => import('./pages/services/services').then((m) => m.Services),
    title: 'IDIRA (CyberArk) Consulting Services',
    data: {
      description:
        'Assess, design, build, onboard, run and fix: IDIRA (CyberArk) services from certified engineers, from a health check to a full managed service.',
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
    title: 'IDIRA (CyberArk) Health Check You Can Do Yourself',
    data: {
      description:
        'Check your IDIRA (CyberArk) platform area by area, self-hosted or cloud. See what to fix first and keep the result as a PDF. No sign-up.',
    },
  },
  {
    path: 'work',
    loadComponent: () => import('./pages/work/work').then((m) => m.Work),
    title: 'Our IDIRA (CyberArk) Work and Clients',
    data: {
      description:
        'The banks, global brands and consultancies PRiVENT has worked with on IDIRA (CyberArk) and privileged access.',
    },
  },
  {
    path: 'how-we-work',
    loadComponent: () => import('./pages/how-we-work/how-we-work').then((m) => m.HowWeWork),
    title: 'How We Run an IDIRA (CyberArk) Project, Step by Step',
    data: {
      description:
        'Assess, design, build, hand over, operate. See what happens at each stage of an IDIRA (CyberArk) project with PRiVENT and what you keep at the end.',
    },
  },
  {
    path: 'team',
    loadComponent: () => import('./pages/team/team').then((m) => m.Team),
    title: 'Certified IDIRA (CyberArk) Engineers: Meet the Team',
    data: {
      description:
        'Meet the certified IDIRA (CyberArk) engineers who scope and deliver your work, led by founder Aamir Khan.',
    },
    resolve: {
      people: () => import('./content/team').then((m) => m.TEAM.filter(({ sample }) => !sample)),
    },
  },
  {
    path: 'blog',
    pathMatch: 'full',
    loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog),
    title: 'IDIRA (CyberArk) Blog: The Engineers’ Hangout',
    data: {
      description:
        'How IDIRA (CyberArk) really works: SIA or PSM, CPM and SRS, connector servers, sessions that will not open, and how to upgrade, move and fix the platform.',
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
    title: 'IDIRA (CyberArk) Self-Check: Six Quick Questions',
    data: {
      description:
        'Six quick questions show which parts of your IDIRA (CyberArk) platform need a closer look. No sign-up, and your answers stay on the page.',
    },
  },
  {
    path: 'assessment',
    loadComponent: () => import('./pages/assessment/assessment').then((m) => m.Assessment),
    title: 'Book an IDIRA (CyberArk) Assessment',
    data: {
      description:
        'Ask a certified specialist to review your IDIRA (CyberArk) setup and tell you what is working, what is not and what to fix first.',
    },
  },
  {
    path: 'video-call',
    loadComponent: () => import('./pages/video-call/video-call').then((m) => m.VideoCall),
    title: 'Request a Video Call',
    data: {
      description:
        'Ask for a video call with an IDIRA (CyberArk) specialist on Zoom, Microsoft Teams or Google Meet. Suggest times that suit you and we reply by email.',
    },
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
    title: 'About Us',
    data: {
      description:
        'PRiVENT is a UK team of certified IDIRA (CyberArk) specialists. Who we are, what we do, who we work with and how to reach us.',
    },
  },
  {
    path: 'privacy',
    loadComponent: () => import('./pages/privacy/privacy').then((m) => m.Privacy),
    title: 'Privacy',
    data: { description: 'What PRiVENT collects through this website, why, and your rights.' },
  },

  // Our app is off the website for now. Its page is still in pages/client-check: see the README.
  { path: 'client-check', redirectTo: 'services/cyberark-health-check' },

  // Addresses used by the previous website.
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
