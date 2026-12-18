import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_PAGES } from '../data/pages';
import {
  buildPageJsonLd,
  countWords,
  findPageByPath,
  normalizeSlug,
} from './seo';
import { estimateTowPrice, validateTowRequest } from './forms';

test('contains all 25 unique pages with clean lowercase slugs', () => {
  assert.equal(ALL_PAGES.length, 25);
  const slugs = new Set(ALL_PAGES.map((p) => p.slug));
  assert.equal(slugs.size, 25);
  for (const page of ALL_PAGES) {
    assert.equal(page.slug, page.slug.toLowerCase());
    assert.match(page.slug, /^\/([a-z0-9-]+\/)?$/);
  }
});

test('route resolver handles trailing slashes, bracket city aliases, and 404', () => {
  assert.equal(normalizeSlug('/services'), '/services/');
  assert.equal(normalizeSlug('/towing-[city-1]/'), '/towing-city-1/');
  assert.equal(findPageByPath(ALL_PAGES, '/flatbed-towing')?.id, 5);
  assert.equal(findPageByPath(ALL_PAGES, '/towing-[city-2]')?.id, 18);
  assert.equal(findPageByPath(ALL_PAGES, '/non-existent-route'), null);
});

test('SEO titles and descriptions are unique and within optimal snippet lengths', () => {
  const titles = new Set<string>();
  const descs = new Set<string>();
  for (const page of ALL_PAGES) {
    assert.ok(!titles.has(page.metaTitle), `Duplicate title on ${page.slug}`);
    assert.ok(!descs.has(page.metaDescription), `Duplicate description on ${page.slug}`);
    titles.add(page.metaTitle);
    descs.add(page.metaDescription);
    assert.ok(page.metaTitle.length <= 60, `Title too long (${page.metaTitle.length}): ${page.slug}`);
    assert.ok(page.metaDescription.length <= 155, `Description too long (${page.metaDescription.length}): ${page.slug}`);
  }
});

test('hero types rotate across A, B, C, D, E with no adjacent identical heroes', () => {
  const seen = new Set(ALL_PAGES.map((p) => p.heroType));
  assert.deepEqual([...seen].sort(), ['A', 'B', 'C', 'D', 'E']);
  for (let i = 1; i < ALL_PAGES.length; i++) {
    assert.notEqual(
      ALL_PAGES[i].heroType,
      ALL_PAGES[i - 1].heroType,
      `Adjacent pages ${ALL_PAGES[i - 1].slug} and ${ALL_PAGES[i].slug} share heroType ${ALL_PAGES[i].heroType}`
    );
  }
});

test('Quick Answer boxes stay concise for AEO (35-70 words)', () => {
  for (const page of ALL_PAGES) {
    const wc = countWords(page.quickAnswerText);
    assert.ok(wc >= 35 && wc <= 70, `Quick answer word count ${wc} out of range on ${page.slug}`);
  }
});

test('JSON-LD builder emits LocalBusiness, Service, FAQPage, BreadcrumbList, and zero fake AggregateRating', () => {
  const flatbed = findPageByPath(ALL_PAGES, '/flatbed-towing/')!;
  const schemas = buildPageJsonLd(flatbed, 'https://example.com');
  const types = schemas.flatMap((s) => (Array.isArray(s['@type']) ? s['@type'] : [s['@type']]));
  assert.ok(types.includes('AutomotiveBusiness'));
  assert.ok(types.includes('BreadcrumbList'));
  assert.ok(types.includes('Service'));
  assert.ok(types.includes('FAQPage'));
  assert.ok(!types.includes('AggregateRating'));
  assert.ok(!types.includes('Review'));
});

test('Request a Tow form validator rejects missing fields and accepts valid input', () => {
  const bad = validateTowRequest({
    name: 'A',
    phone: '123',
    location: 'x',
    vehicle: 'z',
    issue: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.location);
  assert.ok(bad.errors.vehicle);
  assert.ok(bad.errors.issue);

  const good = validateTowRequest({
    name: 'Jordan Lee',
    phone: '(555) 234-5678',
    location: 'Exit 14 Northbound Highway',
    vehicle: '2022 AWD Crossover',
    issue: 'Flatbed tow (AWD / EV / luxury)',
  });
  assert.equal(good.valid, true);
  assert.equal(Object.keys(good.errors).length, 0);
});

test('Tow price estimator calculates consistent low/high ranges with add-ons', () => {
  const base = estimateTowPrice({
    serviceType: 'flatbed',
    miles: 10,
    afterHours: false,
    complexRecovery: false,
  });
  assert.equal(base.lowEstimate, 105 + 40);
  assert.equal(base.highEstimate, 150 + 65);

  const extra = estimateTowPrice({
    serviceType: 'flatbed',
    miles: 10,
    afterHours: true,
    complexRecovery: true,
  });
  assert.equal(extra.lowEstimate, base.lowEstimate + 35 + 95);
  assert.equal(extra.highEstimate, base.highEstimate + 35 + 95);
});
