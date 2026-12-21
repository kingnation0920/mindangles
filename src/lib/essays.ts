import { getCollection, type CollectionEntry } from 'astro:content';
import type { TopicId } from '../data/site';

export type EssayEntry = CollectionEntry<'essays'>;

export async function getPublishedEssays(): Promise<EssayEntry[]> {
  const entries = await getCollection('essays', ({ data }) => !data.draft);
  return entries.sort((a, b) => {
    const diff = b.data.publishedAt.getTime() - a.data.publishedAt.getTime();
    if (diff !== 0) return diff;
    return a.id.localeCompare(b.id, 'en');
  });
}

export async function getEssaysByTopic(topic: TopicId): Promise<EssayEntry[]> {
  const all = await getPublishedEssays();
  return all.filter((entry) => entry.data.topic === topic);
}

export async function getRelatedEssays(
  currentSlug: string,
  topic: TopicId,
  limit = 3,
): Promise<EssayEntry[]> {
  const all = await getPublishedEssays();
  const others = all.filter((entry) => entry.id !== currentSlug);
  const sameTopic = others.filter((entry) => entry.data.topic === topic);
  const otherTopic = others.filter((entry) => entry.data.topic !== topic);
  return [...sameTopic, ...otherTopic].slice(0, limit);
}

export function formatKoreanDate(date: Date): string {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Seoul',
  })
    .format(date)
    .replace(/\.$/, '');
}
