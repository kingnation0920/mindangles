import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

function walkFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function getBuiltEssaySlugs(): string[] {
  const essaysDir = path.join(distDir, 'essays');
  if (!existsSync(essaysDir)) return [];
  return readdirSync(essaysDir).filter((name) => {
    const full = path.join(essaysDir, name);
    return statSync(full).isDirectory() && existsSync(path.join(full, 'index.html'));
  });
}

describe('built dist/ SEO, GEO, 2-Step Bridge, and Ethics audit', () => {
  it('generates all required SEO/GEO endpoints and at least one essay page', () => {
    const required = [
      'index.html',
      'about/index.html',
      'essays/index.html',
      'angles/person/index.html',
      'angles/trend/index.html',
      'robots.txt',
      'sitemap-index.xml',
      'rss.xml',
    ];
    for (const rel of required) {
      expect(existsSync(path.join(distDir, rel)), `missing dist/${rel}`).toBe(true);
    }
    expect(getBuiltEssaySlugs().length).toBeGreaterThan(0);
  });

  it('contains zero real-name, phone, street-address, or booking-URL leaks across all built text files', () => {
    const files = walkFiles(distDir).filter((file) => /\.(html|xml|txt|json)$/.test(file));
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      expect(content, `ethics leak in ${file}`).not.toMatch(
        /김민경|02-566-8291|강남대로\s*320|\/pages\/02/,
      );
    }
  });

  it('keeps global footer free of sitewide mindgrove.kr links on all pages', () => {
    const htmlFiles = walkFiles(distDir).filter((file) => file.endsWith('.html'));
    expect(htmlFiles.length).toBeGreaterThan(0);
    for (const file of htmlFiles) {
      const html = readFileSync(file, 'utf8');
      const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/i);
      expect(footerMatch, `missing footer in ${file}`).not.toBeNull();
      expect(footerMatch![0], `sitewide mindgrove.kr link in footer of ${file}`).not.toContain(
        'mindgrove.kr',
      );
    }
  });

  it('renders canonical, OG image, Article+BreadcrumbList JSON-LD, and single 2-Step Author Bridge link on every essay page', () => {
    const slugs = getBuiltEssaySlugs();
    expect(slugs.length).toBeGreaterThan(0);
    for (const slug of slugs) {
      const html = readFileSync(path.join(distDir, 'essays', slug, 'index.html'), 'utf8');
      expect(html).toContain(`<link rel="canonical" href="https://mindangles.com/essays/${slug}">`);
      expect(html).toContain('"@type":"Article"');
      expect(html).toContain('"@type":"BreadcrumbList"');
      expect(html).toContain(
        '"worksFor":{"@type":"Organization","name":"사람과성장 코칭심리상담센터","url":"https://mindgrove.kr"}',
      );

      const anchorMatches = html.match(/href="https:\/\/mindgrove\.kr[^"]*"/g) ?? [];
      expect(anchorMatches).toHaveLength(1);
      expect(anchorMatches[0]).toContain('utm_source=mindangles');
      expect(anchorMatches[0]).toContain('utm_medium=author_card');
      expect(anchorMatches[0]).toContain(`utm_campaign=${slug}`);
    }
  });

  it('generates valid rss.xml referencing published essays and does not expose llms.txt', () => {
    expect(existsSync(path.join(distDir, 'llms.txt'))).toBe(false);

    const rss = readFileSync(path.join(distDir, 'rss.xml'), 'utf8');
    expect(rss).toContain('<rss');
    for (const slug of getBuiltEssaySlugs()) {
      expect(rss).toContain(`https://mindangles.com/essays/${slug}`);
    }
  });
});
