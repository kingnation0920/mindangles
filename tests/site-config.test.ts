import { describe, expect, it } from 'vitest';
import { SITE, TOPICS, TOPIC_MAP } from '../src/data/site';

describe('site configuration and ethics guardrails', () => {
  it('defines mindangles.com and all 6 fixed topics', () => {
    expect(SITE.domain).toBe('https://mindangles.com');
    expect(TOPICS.map((t) => t.id)).toEqual([
      'person',
      'trend',
      'relation',
      'achievement',
      'media',
      'recovery',
    ]);
    expect(TOPIC_MAP.trend.label).toBe('세대·직장 트렌드');
  });

  it('contains zero real-name, phone, or street-address leaks', () => {
    const serialized = JSON.stringify({ SITE, TOPICS });
    expect(serialized).not.toMatch(/김민경|02-566-8291|강남대로\s*320|\/pages\/02/);
  });
});
