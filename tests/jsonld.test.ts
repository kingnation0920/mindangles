import { describe, expect, it } from 'vitest';
import {
  buildEssayJsonLd,
  buildTopicJsonLd,
  buildWebsiteJsonLd,
} from '../src/lib/jsonld';

describe('SEO/GEO JSON-LD builders', () => {
  const baseEssay = {
    slug: 'dawn-alarm-control-psychology',
    title: '새벽 다섯 시 알람 인증 뒤에 숨은 통제감의 심리학',
    description: '통제 소재와 조건부 자기가치감 각도로 갓생 인증 열풍을 읽는다.',
    topic: 'trend' as const,
    publishedAt: new Date('2026-12-21T00:00:00+09:00'),
    readingMinutes: 8,
    wordCount: 5400,
    faqs: [
      { q: '질문 1?', a: '답변 1.' },
      { q: '질문 2?', a: '답변 2.' },
    ],
  };

  it('separates Publisher (Mind Angles) and Author worksFor (mindgrove.kr) with zero real-name leak', () => {
    const ld = buildEssayJsonLd(baseEssay);
    const graph = ld['@graph'] as Record<string, unknown>[];
    const article = graph.find((node) => node['@type'] === 'Article') as Record<string, any>;
    expect(article).toBeDefined();
    expect(article.publisher.name).toBe('Mind Angles');
    expect(article.publisher.url).toBe('https://mindangles.com');
    expect(article.author.name).toBe('사람과성장 센터장');
    expect(article.author.worksFor.url).toBe('https://mindgrove.kr');
    expect(JSON.stringify(ld)).not.toMatch(/김민경|02-566-8291|강남대로\s*320/);
  });

  it('includes FAQPage when faqs are non-empty and omits FAQPage when faqs are empty', () => {
    const withFaq = buildEssayJsonLd(baseEssay)['@graph'] as Record<string, any>[];
    const faqNode = withFaq.find((n) => n['@type'] === 'FAQPage');
    expect(faqNode).toBeDefined();
    expect(faqNode?.mainEntity).toHaveLength(2);

    const withoutFaq = buildEssayJsonLd({ ...baseEssay, faqs: [] })['@graph'] as Record<string, any>[];
    expect(withoutFaq.find((n) => n['@type'] === 'FAQPage')).toBeUndefined();
    expect(withoutFaq.map((n) => n['@type'])).toEqual(['Article', 'BreadcrumbList']);
  });

  it('builds 3-level BreadcrumbList and defaults Article.image to /og-default.png', () => {
    const graph = buildEssayJsonLd(baseEssay)['@graph'] as Record<string, any>[];
    const article = graph.find((n) => n['@type'] === 'Article')!;
    const breadcrumb = graph.find((n) => n['@type'] === 'BreadcrumbList')!;

    expect(article.image).toBe('https://mindangles.com/og-default.png');
    expect(breadcrumb.itemListElement).toHaveLength(3);
    expect(breadcrumb.itemListElement[1].name).toBe('세대·직장 트렌드');
    expect(breadcrumb.itemListElement[1].item).toBe('https://mindangles.com/angles/trend');
    expect(breadcrumb.itemListElement[2].item).toBe('https://mindangles.com/essays/dawn-alarm-control-psychology');
  });

  it('uses custom ogImage when provided and builds website/topic schemas cleanly', () => {
    const graph = buildEssayJsonLd({
      ...baseEssay,
      ogImage: '/essays/dawn-alarm-control-psychology/1.jpg',
    })['@graph'] as Record<string, any>[];
    const article = graph.find((n) => n['@type'] === 'Article')!;
    expect(article.image).toBe('https://mindangles.com/essays/dawn-alarm-control-psychology/1.jpg');

    const siteLd = buildWebsiteJsonLd() as Record<string, any>;
    expect(siteLd['@type']).toBe('WebSite');
    expect(siteLd.url).toBe('https://mindangles.com');

    const topicLd = buildTopicJsonLd('trend', 3) as Record<string, any>;
    expect(topicLd['@type']).toBe('CollectionPage');
    expect(topicLd.url).toBe('https://mindangles.com/angles/trend');
  });
});
