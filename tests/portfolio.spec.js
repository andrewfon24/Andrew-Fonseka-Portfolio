import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const slugs = ['aegon', 'panasia', 'godrej', 'petmart'];
mkdirSync('test-results/review', { recursive: true });

// Freelance work, the wrong Aegon periods and withdrawn claims must never reach the public build.
const banned = ['Saudi', 'DIMO', 'DATS', 'freelance', 'B2B apparel', 'H1 to H2', 'H2 2026', 'H1 2026 = 100', 'Contact me about a role', 'coordinator', 'Hiring a Paid Media Specialist', 'client-reported', 'first-order', '22 marketers', 'US$850', 'Dynamics 365', 'Google Ads API', '2.4×', '11.7×'];
// Aegon results are confidential under Andrew's NDA (3 Dec 2026): direction only, no figures or scale facts.
// The Aegon case page itself carries no NDA wording (Andrew, 3 Dec 2026).
const aegonBanned = ['−15%', '+17 pts', '+22%', '22 colleagues', '~200', '50+', 'seven-figure', 'multi-million', '5.5', '7.0', '7.8'];

const noOverflow = async (page, width) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
};
const axe = async (page) => {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
};
const files = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));

test('homepage: story-led structure, proof, navigation and metadata', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page).toHaveTitle('Andrew Fonseka | Paid Media Specialist');
  await expect(page.locator('.hero .eyebrow')).toHaveText('Andrew Fonseka · Paid Media Specialist · Greater Vancouver');
  await expect(page.locator('h1')).toHaveText('Most ad reports stop at the click. Mine start there.');
  await expect(page.locator('.hero .hero-line')).toHaveText('Paid media measured to the sale, with the automation to run it at scale.');
  await expect(page.locator('.hero .actions a')).toHaveText(['Contact me', 'View résumé (PDF)']);
  await expect(page.locator('.hero .btn-dark')).toHaveAttribute('href', /^mailto:andrew@andrewfonseka\.com/);
  await expect(page.locator('.hero-portrait img')).toHaveAttribute('alt', 'Andrew Fonseka, Paid Media Specialist');
  await expect(page.locator('.site-nav a')).toHaveText(['Results', 'Approach', 'About', 'References']);
  await expect(page.locator('.site-header .btn-dark')).toHaveText('Contact me');
  await expect(page.locator('.site-header .btn-dark')).toHaveAttribute('href', /^mailto:andrew@andrewfonseka\.com\?subject=Paid%20Media%20Specialist%20role/);

  // The reader's problem first (StoryBrand), then the proof.
  await expect(page.locator('#hook-title')).toHaveText('The dashboard says the campaign worked. Sales says it didn’t.');
  await expect(page.locator('.metric .value')).toHaveText(['259', 'US$97', '~US$350K', '4:1']);
  await expect(page.locator('.metric small').first()).toHaveText('Pan Asia Bank, 2023');
  await expect(page.locator('.metrics-note')).toContainText('confidential under my NDA');

  const order = await page.locator('main > section[id]').evaluateAll((s) => s.map((x) => x.id));
  expect(order).toEqual(['results', 'approach', 'toolkit', 'about', 'references']);
  expect(await page.locator('.case-card').evaluateAll((a) => a.map((x) => x.pathname))).toEqual(slugs.map((s) => `/case-studies/${s}/`));
  await expect(page.locator('#aegon h3')).toHaveText('First, make the numbers match. Then make them grow.');
  await expect(page.locator('#results .badge')).toHaveCount(0);
  await expect(page.locator('#skills, .skill')).toHaveCount(0);
  await expect(page.getByText('Explore by skill')).toHaveCount(0);
  const portrait = await page.locator('.hero-portrait img').evaluate((img) => { const r = img.getBoundingClientRect(); return { ratio: r.width / r.height, transform: getComputedStyle(img.parentElement).transform }; });
  expect(Math.abs(portrait.ratio - 0.8)).toBeLessThan(0.02);
  expect(portrait.transform).toBe('none');
  const media = await page.locator('#results .case-media').evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { top: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; }));
  expect(media).toHaveLength(4);
  expect(new Set(media.map((m) => m.top)).size).toBe(2);
  expect(media[0].top).toBe(media[1].top);
  expect(media[2].top).toBe(media[3].top);
  expect(new Set(media.map((m) => m.h)).size).toBe(1);
  expect(new Set(media.map((m) => m.w)).size).toBe(1);
  for (const m of media) expect(Math.abs(m.w - m.h)).toBeLessThanOrEqual(1);
  await expect(page.locator('#results .case-card h3')).toHaveCount(4);
  await expect(page.locator('#results .section-head a')).toHaveCount(0);
  await expect(page.locator('#results .eyebrow').first()).toHaveText('Selected results');
  await expect(page.locator('#about .timeline')).toContainText('Intermediate Channel Marketing Specialist (Paid Media)');
  const fit = await page.locator('#results .case-media .case-img').evaluateAll((imgs) => imgs.map((i) => { const r = i.getBoundingClientRect(), p = i.parentElement.getBoundingClientRect(); return r.width <= p.width + 1 && r.height <= p.height + 1; }));
  expect(fit.every(Boolean)).toBe(true);
  await expect(page.locator('.hero-row')).toHaveCount(0);
  await expect(page.locator('#approach .sec-label')).toHaveText('Approach');
  await expect(page.locator('#approach .approach-copy h3')).toHaveText('Follow an enquiry to its next step.');
  await expect(page.locator('.signal-card li')).toHaveCount(3);
  await expect(page.locator('.signal-link')).toHaveAttribute('href', '/case-studies/aegon/');
  await expect(page.locator('.decisions b')).toHaveText(['Agree on the outcome', 'Check the measurement', 'Send quality signals back', 'Move the budget']);
  await expect(page.locator('#toolkit .tool-column')).toHaveCount(2);
  await expect(page.locator('#toolkit .tool-group h3')).toHaveText(['Paid media platforms', 'Productivity, project management and automation', 'CMS, e-commerce and design', 'Analytics and tracking', 'Email and CRM', 'SEO and search research', 'Certifications']);
  await expect(page.locator('#toolkit .chip:not(.cert)')).toHaveCount(27);
  await expect(page.locator('#toolkit .chip-logo img')).toHaveCount(31);
  await expect(page.locator('.cert')).toHaveCount(4);

  // About opens on the bank's pushback and ends on the next layer.
  await expect(page.locator('#about .sec-label')).toHaveText('About');
  await expect(page.locator('#about .about-copy h3')).toHaveText('The brief changed. My question stayed the same.');
  await expect(page.locator('#about .about-copy .actions a')).toHaveText(['Résumé (PDF)', 'Portfolio (PDF)']);
  await expect(page.locator('.timeline-title')).toHaveText('From Colombo to Greater Vancouver');
  await expect(page.locator('.timeline li')).toHaveCount(5);
  await expect(page.locator('.timeline strong')).toHaveText(['Aegon, Langley, BC', 'University Canada West', 'Kites Global', 'Enfection', 'University of London']);
  await expect(page.locator('.timeline li.is-featured strong')).toHaveText(['Aegon, Langley, BC', 'Kites Global']);
  await expect(page.locator('.timeline .when').first()).toHaveText('January 2025 to October 2026');
  await expect(page.locator('#approach .ai-panel h3')).toHaveText('How I use AI in paid media');
  await expect(page.locator('#approach .ai-card')).toHaveCount(3);
  await expect(page.locator('#approach .ai-card .ai-icon svg')).toHaveCount(3);
  await expect(page.locator('#approach .ai-card b')).toHaveText(['An AI-assisted campaign builder', 'Human sign-off before launch', 'Agentic workflows, in-house']);
  const home = await page.locator('body').innerText();
  for (const gone of ['Next layer', 'next layer', 'context engineering', 'Context engineering', 'Agency range', 'min read']) expect(home, `home must not show ${gone}`).not.toContain(gone);
  await expect(page.locator('.site-footer a')).toHaveText(['Back to top']);
  await expect(page.locator('.site-footer .footer-bottom > *')).toHaveText(['© 2026 Andrew Fonseka', 'Greater Vancouver, BC', 'Back to top']);
  const band = await page.locator('#contact').boundingBox();
  expect(band.width, 'contact band spans the page').toBe(page.viewportSize().width);
  await expect(page.locator('.quote')).toHaveCount(3);

  // Contact: one panel, buttons in the agreed order.
  await expect(page.locator('#contact h2')).toHaveText('Let’s talk about what happens after the click.');
  await expect(page.locator('#contact p').first()).toContainText('an agency managing client accounts or an in-house team');
  await expect(page.locator('#contact .actions a')).toHaveText(['Contact me', 'Connect on LinkedIn', 'View résumé (PDF)', 'Portfolio (PDF)']);
  await expect(page.locator('#contact .avail, #contact .cta-art, #contact img')).toHaveCount(0);
  expect(await page.locator('#contact h2').evaluate((e) => getComputedStyle(e.parentElement.parentElement).textAlign)).toBe('center');

  await expect(page.locator('meta[name=robots]')).toHaveCount(0);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://andrewfonseka.com/');
  const person = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(person['@type']).toBe('Person');
  expect(person.address).toBeUndefined();
  expect(errors).toEqual([]);
});

test('proof cards link to case studies', async ({ page, request }) => {
  await page.goto('/');
  for (const href of await page.locator('.metric').evaluateAll((a) => a.map((x) => x.getAttribute('href')))) expect((await request.get(href)).status(), href).toBe(200);
});

test('no withdrawn or incorrect claims anywhere in the built site', async () => {
  const sources = files('dist').filter((f) => /\.(html|js|css|xml|txt|json)$/.test(f));
  for (const f of sources) {
    const text = readFileSync(f, 'utf8');
    for (const phrase of banned) expect(text.includes(phrase), `${phrase} in ${f}`).toBe(false);
  }
});

test('Aegon results stay confidential: direction only, no figures', async ({ page }) => {
  for (const path of ['/', '/case-studies/aegon/']) {
    await page.goto(path);
    const text = await page.locator('body').innerText();
    for (const figure of aegonBanned) expect(text, `${path} must not show ${figure}`).not.toContain(figure);
  }
  await expect(page.locator('.prose')).toContainText('Meta Event Match Quality');
  const caseText = await page.locator('body').innerText();
  expect(caseText).not.toMatch(/\bNDA\b|confidential/i);
  await expect(page.locator('.nda')).toHaveCount(0);
});

test('charts carry only real figures or say they are schematic', async ({ page }) => {
  await page.goto('/case-studies/aegon/');
  await expect(page.locator('.c3d').filter({ hasText: 'The CRM-to-bidding loop' })).toContainText('no real data');
  await expect(page.locator('.c3d').filter({ hasText: 'The campaign builder' })).toContainText('dummy fields');
  await page.goto('/case-studies/panasia/');
  await expect(page.locator('.c3d').filter({ hasText: 'Budget re-split monthly' })).toContainText('Meta 60');
  await expect(page.locator('.prose .source')).toContainText('How the 259 were counted');
});

for (const width of [1440, 1024, 768, 390, 320]) {
  test(`homepage at ${width}px: no overflow, nav fits, accessibility`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await noOverflow(page, width);
    await expect(page.locator('.site-nav')).toBeVisible();
    expect(await page.locator('.site-nav').evaluate((n) => n.scrollWidth - n.clientWidth), 'all nav links fit without scrolling').toBeLessThanOrEqual(1);
    if (width === 390) {
      await page.setViewportSize({ width, height: 844 });
      const cta = await page.locator('.hero .btn-dark').boundingBox();
      expect(cta.y + cta.height, 'primary CTA inside a 390×844 phone viewport').toBeLessThanOrEqual(844);
    }
    await axe(page);
    await page.screenshot({ path: `test-results/review/home-${width}.png`, fullPage: true });
  });
}

for (const slug of slugs) {
  test(`case ${slug}: story spine, evidence, mobile and accessibility`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`/case-studies/${slug}/`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.prose .spine')).toContainText(['Every day', 'One day', 'Because of that', 'Until finally']);
    await expect(page.locator('.prose .lesson')).toContainText('What I’d do next time');
    expect(await page.locator('.article-cover .c3d, .article-cover .photo-card').count()).toBeGreaterThanOrEqual(2);
    const transforms = await page.locator('.c3d-card, .photo-card').evaluateAll((els) => els.map((e) => getComputedStyle(e).transform));
    expect(transforms.every((t) => t === 'none')).toBe(true);
    await expect(page.locator('.facts')).toBeVisible();
    await expect(page.locator('.next-card')).toBeVisible();
    await axe(page);
    await page.screenshot({ path: `test-results/review/case-${slug}-1440.png`, fullPage: true });
    await page.setViewportSize({ width: 390, height: 900 });
    await page.reload();
    await noOverflow(page, 390);
    await page.screenshot({ path: `test-results/review/case-${slug}-390.png`, fullPage: true });
    expect(errors).toEqual([]);
  });
}

test('every local link, image and document resolves; 404 recovers', async ({ page, request }) => {
  const pages = ['/', ...slugs.map((s) => `/case-studies/${s}/`), '/404.html'];
  const seen = new Set();
  for (const path of pages) {
    await page.goto(path);
    const urls = await page.evaluate(() => [
      ...[...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')),
      ...[...document.querySelectorAll('img')].map((i) => i.getAttribute('src')),
    ]);
    for (const url of urls) {
      const clean = url.split('#')[0];
      if (!clean || seen.has(clean)) continue;
      seen.add(clean);
      const res = await request.get(clean);
      expect(res.status(), clean).toBe(200);
    }
    expect(await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length)).toBe(0);
  }
  for (const doc of ['Andrew_Fonseka_Resume.pdf', 'Andrew_Fonseka_Portfolio.pdf']) {
    const pdf = await request.get(`/documents/${doc}`);
    expect(pdf.headers()['content-type']).toContain('pdf');
  }
  for (const gone of ['/evidence/meta-ads-may-aug-2026.png', '/images/campaigns/university.webp']) expect((await request.get(gone)).status(), gone).toBe(404);
  await page.goto('/no-such-page/');
  await expect(page.getByRole('link', { name: 'See the work' }).first()).toBeVisible();
});

test('content reads without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('#results .case-card').first()).toBeVisible();
  await expect(page.locator('#references blockquote').first()).toBeVisible();
  await page.goto('/case-studies/aegon/');
  await expect(page.locator('.c3d-mock')).toBeVisible();
  await context.close();
});
