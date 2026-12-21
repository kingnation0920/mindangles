import { SITE, TOPIC_MAP, type TopicId } from '../data/site';

export interface EssayFaqItem {
  q: string;
  a: string;
}

export interface EssayJsonLdInput {
  slug: string;
  title: string;
  description: string;
  topic: TopicId;
  publishedAt: Date;
  updatedAt?: Date;
  readingMinutes: number;
  wordCount?: number;
  ogImage?: string;
  faqs?: readonly EssayFaqItem[];
}

function absoluteUrl(pathname: string): string {
  return new URL(pathname, SITE.domain).href;
}

function buildAuthorNode() {
  return {
    '@type': 'Person',
    '@id': `${SITE.domain}/about#author`,
    name: SITE.authorName,
    jobTitle: SITE.authorTitle,
    url: `${SITE.domain}/about`,
    worksFor: {
      '@type': 'Organization',
      name: SITE.orgName,
      url: SITE.orgUrl,
    },
  };
}

function buildPublisherNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE.domain}/#organization`,
    name: SITE.name,
    url: SITE.domain,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(SITE.defaultOgImage),
    },
  };
}

export function buildWebsiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.domain}/#website`,
    name: SITE.name,
    alternateName: SITE.koName,
    url: SITE.domain,
    description: SITE.description,
    inLanguage: 'ko-KR',
    publisher: buildPublisherNode(),
  };
}

export function buildTopicJsonLd(topicId: TopicId, essayCount: number): Record<string, unknown> {
  const topic = TOPIC_MAP[topicId];
  const url = absoluteUrl(`/angles/${topicId}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    name: `${topic.label} | ${SITE.name}`,
    description: topic.description,
    url,
    inLanguage: 'ko-KR',
    numberOfItems: essayCount,
    isPartOf: {
      '@id': `${SITE.domain}/#website`,
    },
  };
}

export function buildEssayJsonLd(input: EssayJsonLdInput): Record<string, unknown> {
  const topic = TOPIC_MAP[input.topic];
  const essayUrl = absoluteUrl(`/essays/${input.slug}`);
  const topicUrl = absoluteUrl(`/angles/${input.topic}`);
  const imageUrl = absoluteUrl(input.ogImage ?? SITE.defaultOgImage);
  const publishedIso = input.publishedAt.toISOString();
  const modifiedIso = (input.updatedAt ?? input.publishedAt).toISOString();

  const articleNode: Record<string, unknown> = {
    '@type': 'Article',
    '@id': `${essayUrl}#article`,
    headline: input.title,
    description: input.description,
    inLanguage: 'ko-KR',
    datePublished: publishedIso,
    dateModified: modifiedIso,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': essayUrl,
    },
    articleSection: topic.label,
    image: imageUrl,
    timeRequired: `PT${input.readingMinutes}M`,
    author: buildAuthorNode(),
    publisher: buildPublisherNode(),
  };

  if (input.wordCount && input.wordCount > 0) {
    articleNode.wordCount = input.wordCount;
  }

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE.domain}/` },
      { '@type': 'ListItem', position: 2, name: topic.label, item: topicUrl },
      { '@type': 'ListItem', position: 3, name: input.title, item: essayUrl },
    ],
  };

  const graph: Record<string, unknown>[] = [articleNode, breadcrumbNode];

  const validFaqs = (input.faqs ?? []).filter((f) => f.q.trim() && f.a.trim());
  if (validFaqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: validFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
