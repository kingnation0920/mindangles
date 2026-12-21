import type { APIRoute } from 'astro';
import { EDITORIAL_PRINCIPLES, SITE, TOPICS, TOPIC_MAP } from '../data/site';
import { getPublishedEssays } from '../lib/essays';

export const GET: APIRoute = async () => {
  const essays = await getPublishedEssays();

  const lines = [
    `# ${SITE.name} (${SITE.koName}) — ${SITE.domain}`,
    '',
    `> ${SITE.tagline}`,
    `> ${SITE.description}`,
    '',
    '## Editorial Principles',
    ...EDITORIAL_PRINCIPLES.map((item) => `- ${item}`),
    '',
    '## Author & Affiliation',
    `- Author: ${SITE.authorName} (${SITE.authorTitle})`,
    `- Affiliation: ${SITE.orgName} (${SITE.orgUrl})`,
    `- About: ${SITE.domain}/about`,
    `- RSS: ${SITE.domain}/rss.xml`,
    '',
    '## Topics (Angles)',
    ...TOPICS.map((t) => `- ${t.label}: ${SITE.domain}/angles/${t.id} — ${t.description}`),
    '',
    '## Published Essays',
    ...essays.map(
      (essay) =>
        `- [${essay.data.title}](${SITE.domain}/essays/${essay.id}) (${TOPIC_MAP[essay.data.topic].label}, ${essay.data.publishedAt.toISOString().slice(0, 10)}) — ${essay.data.description}`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
