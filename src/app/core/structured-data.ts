import { ArticleSummary } from '../content/articles';
import { ServicePage } from '../content/service-pages';
import { TeamMember } from '../content/team';
import { SITE } from './site';

const ORGANISATION = { '@id': `${SITE.origin}/#organisation` };

/** The page being described, and what it is about when it is more than a plain page. */
export interface PageDescription {
  readonly url: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly service?: ServicePage;
  readonly article?: ArticleSummary;
  readonly people?: readonly TeamMember[];
}

/** Describes a page to search engines with the schema.org vocabulary. */
export function structuredData(page: PageDescription): object {
  const { url, description, image, service, article, people = [] } = page;
  const graph: object[] = [
    {
      '@type': 'Organization',
      ...ORGANISATION,
      name: SITE.name,
      legalName: 'PRiVENT Ltd',
      description: 'Certified CyberArk (Idira) consultants for banks and regulated organisations.',
      url: `${SITE.origin}/`,
      logo: `${SITE.origin}/images/logo.png`,
      email: SITE.email,
      telephone: SITE.phone,
      sameAs: [SITE.linkedIn],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Milton Keynes',
        postalCode: 'MK14 6GP',
        addressCountry: 'GB',
      },
      knowsAbout: ['CyberArk', 'Idira', 'Privileged access management', 'Privilege Cloud'],
    },
  ];

  if (service) {
    graph.push({
      '@type': 'Service',
      name: service.name,
      serviceType: service.pageTitle,
      description,
      url,
      provider: ORGANISATION,
      areaServed: ['United Kingdom', 'Europe'],
    });
  }
  if (article) {
    graph.push({
      '@type': 'BlogPosting',
      headline: article.title,
      description,
      image,
      url,
      mainEntityOfPage: url,
      articleSection: article.topic,
      inLanguage: 'en-GB',
      author: ORGANISATION,
      publisher: ORGANISATION,
    });
  }
  for (const { name, role, photo } of people) {
    graph.push({
      '@type': 'Person',
      name,
      jobTitle: role,
      image: `${SITE.origin}/${photo}`,
      worksFor: ORGANISATION,
    });
  }

  const trail = breadcrumbs(page);
  if (trail.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(({ name, item }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item,
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function breadcrumbs({ url, title, service, article }: PageDescription) {
  const trail = [{ name: 'Home', item: `${SITE.origin}/` }];
  if (service?.path.startsWith('/services/')) {
    trail.push({ name: 'Services', item: `${SITE.origin}/services` });
  }
  if (article) {
    trail.push({ name: 'Blog', item: `${SITE.origin}/blog` });
  }
  if (url !== trail[0].item) {
    trail.push({ name: service?.name ?? article?.title ?? title, item: url });
  }
  return trail;
}
