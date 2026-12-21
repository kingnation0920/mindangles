import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { getPublishedEssays } from '../lib/essays';

export async function GET(context: APIContext) {
  const essays = await getPublishedEssays();
  return rss({
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    site: context.site ?? SITE.domain,
    items: essays.map((essay) => ({
      title: essay.data.title,
      pubDate: essay.data.publishedAt,
      description: essay.data.description,
      link: `/essays/${essay.id}`,
    })),
    customData: '<language>ko-kr</language>',
  });
}
