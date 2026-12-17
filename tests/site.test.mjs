import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile, readdir } from 'node:fs/promises';
import postcss from 'postcss';
import { createServer, preview } from 'vite';
import { chromium } from 'playwright';
import { pageIds, paths } from '../src/pages.ts';

const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const origin = 'https://tofu1201.me';
let browser, server, url;

before(async () => {
  browser = await chromium.launch();
  server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
  url = server.resolvedUrls.local[0];
});

after(async () => {
  await browser?.close();
  server?.httpServer.close();
});

test('Published CSS widths use relative units', async () => {
  const assetDir = new URL('../dist/assets/', import.meta.url);
  const stylesheets = (await readdir(assetDir)).filter(file => file.endsWith('.css'));
  assert.ok(stylesheets.length);
  for (const stylesheet of stylesheets) {
    const css = await readFile(new URL(stylesheet, assetDir), 'utf8');
    postcss.parse(css, { from: stylesheet }).walkDecls(/^(?:(?:min|max)-)?width$/i, declaration => {
      assert.doesNotMatch(declaration.value, /(?:\d|\.\d)(?:px|cm|mm|q|in|pc|pt)\b/i, declaration.toString());
    });
  }
});

async function open(t, width, reducedMotion = 'reduce') {
  const page = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion });
  t.after(() => page.close());
  page.setDefaultTimeout(5000);
  await page.route('https://api.github.com/**', route => route.fulfill({ status: 503 }));
  await page.route('**/api/contact', route => route.fulfill({ status: 404 }));
  return page;
}

test('Development HTML styles the first render before JavaScript runs', async t => {
  const dev = await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false } });
  t.after(() => dev.close());
  await dev.listen();
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
  t.after(() => page.close());
  for (const [path, selector, display] of [['/', '.hero', 'grid'], ['/journey/', '.timeline summary', 'flex']]) {
    await page.goto(new URL(path, dev.resolvedUrls.local[0]).href);
    assert.equal(await page.locator(selector).first().evaluate(el => getComputedStyle(el).display), display);
  }
});

async function checkAccessibility(page, state) {
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'wcag2aaa'] },
    });
    return result.violations.map(v => [v.id, v.nodes.map(n => [n.target, n.failureSummary])]);
  });
  assert.deepEqual(violations, [], state);
  const small = await page.locator('a:visible, button:visible, input:visible, textarea:visible, summary:visible').evaluateAll(
    controls => controls.flatMap(control => {
      const { width, height } = control.getBoundingClientRect();
      return width < 44 || height < 44 ? [{ control: control.outerHTML.slice(0, 100), width, height }] : [];
    })
  );
  assert.deepEqual(small, [], state);
}

for (const width of [320, 1280]) {
  test(`Automated WCAG checks, 44px targets and reflow at ${width}px`, async t => {
    const page = await open(t, width);
    for (const id of pageIds) {
      await page.goto(new URL(paths[id], url).href);
      await page.addScriptTag({ path: axePath });
      await page.locator(id === 'home' ? '.hero' : '.chapter.' + id).waitFor();
      if (id === 'projects') await page.getByText(/顯示備用作品/).waitFor();
      if (id === 'journey') await page.locator('summary').first().press('Enter');
      if (id === 'contact') await page.getByRole('button', { name: '送出留言' }).click();
      await page.evaluate(() => document.fonts.ready);
      await checkAccessibility(page, id);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, id);
      assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1);
      assert.equal(await page.evaluate(() => document.getAnimations().length), 0, id);
    }
  });
}

test('Glossary opens with the keyboard and returns focus on Escape', async t => {
  const page = await open(t, 320);
  await page.goto(url);
  await page.addScriptTag({ path: axePath });
  const trigger = page.getByRole('button', { name: '名詞說明', exact: true });
  await trigger.press('Enter');
  const dialog = page.getByRole('dialog', { name: '名詞說明' });
  await dialog.waitFor();
  assert.ok(await dialog.getByRole('button').evaluate(el => el.matches(':focus-visible')));
  assert.ok((await dialog.innerText()).includes('兒童及少年福利促進委員會'));
  await checkAccessibility(page, 'glossary');
  await page.keyboard.press('Escape');
  assert.ok(await trigger.evaluate(el => el.matches(':focus')));
});

test('Email example has enhanced text contrast and accessible instructions', async t => {
  const page = await open(t, 390);
  await page.goto(url + 'contact/');
  const field = page.getByLabel('電子郵件');
  const ratio = await field.evaluate(el => {
    const luminance = color => color.match(/\d+/g).map(c => Number(c) / 255)
      .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
      .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
    const example = getComputedStyle(el, '::placeholder');
    const background = getComputedStyle(el).backgroundColor;
    return (luminance(background) + 0.05) / (luminance(example.color) + 0.05);
  });
  assert.ok(ratio >= 7, `Placeholder contrast ${ratio}:1`);
  assert.equal(await field.getAttribute('aria-describedby'), 'email-hint');
  await page.getByRole('button', { name: '送出留言' }).click();
  assert.equal(await field.getAttribute('aria-describedby'), 'email-error email-hint');
});

test('Skip link, menu, keyboard navigation, history and motion preference', async t => {
  const page = await open(t, 390, 'no-preference');
  await page.goto(url);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.locator('main:focus').waitFor();
  assert.ok(await page.evaluate(() => document.getAnimations().length > 0));
  await page.getByRole('button', { name: '暫停動畫' }).press('Enter');
  await page.reload();
  await page.getByRole('button', { name: '播放動畫' }).waitFor();
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);

  const menu = page.getByRole('button', { name: '開啟選單' });
  await menu.press('Enter');
  await page.keyboard.press('Tab');
  await page.locator('nav a:focus').waitFor();
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.ok(await menu.evaluate(el => el.matches(':focus')));
  await menu.press('Space');
  await page.getByRole('link', { name: '個人歷程', exact: true }).press('Enter');
  await page.locator('main:focus').waitFor();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await page.locator('details[open]').waitFor();
  await page.goBack();
  await page.locator('.hero').waitFor();
});

test('Message validation, failed delivery, retry and confirmed delivery', async t => {
  const page = await open(t, 390);
  await page.goto(url + 'contact/');
  const submit = page.getByRole('button', { name: '送出留言' });
  await submit.click();
  await page.locator('#name:focus[aria-invalid="true"]').waitFor();
  await page.getByLabel('姓名或暱稱').fill('Tofu');
  await page.getByLabel('電子郵件').fill('bad');
  await page.getByLabel('留言內容').fill('測試');
  await submit.click();
  await page.locator('#email:focus[aria-invalid="true"]').waitFor();
  await page.getByLabel('電子郵件').fill('tofu@example.com');
  await submit.click();
  await page.getByRole('alert').getByRole('link').waitFor();
  assert.equal(await page.getByLabel('留言內容').inputValue(), '測試');
  await page.route('**/api/contact', route => route.fulfill({ json: { success: true } }));
  await submit.click();
  await page.getByText(/留言已送出/).waitFor();
  assert.equal(await page.getByLabel('留言內容').inputValue(), '');
});

test('Crawlers can read canonical pages, names and meeting dates without JavaScript', async t => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  t.after(() => page.close());
  page.setDefaultTimeout(4000);
  const request = page.request;
  const sitemap = await (await request.get(url + 'sitemap.xml')).text();
  const robots = await (await request.get(url + 'robots.txt')).text();
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
  assert.equal((await request.get(url + 'share.png')).status(), 200);
  assert.equal((await request.get(url + 'not-a-page/')).status(), 404);

  const titles = new Set();
  const descriptions = new Set();
  for (const id of pageIds) {
    const canonical = origin + paths[id];
    const response = await page.goto(new URL(paths[id], url).href);
    assert.equal(response.status(), 200, id);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    assert.ok(title.includes('陳宥輔') && !titles.has(title));
    assert.ok(description.includes('陳宥輔') && !descriptions.has(description));
    titles.add(title);
    descriptions.add(description);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), canonical);
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'), canonical);
    const robotsMeta = await page.locator('meta[name="robots"]').getAttribute('content');
    assert.equal(sitemap.includes('<loc>' + canonical + '</loc>'), !robotsMeta.includes('noindex'));
    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())['@graph'];
    const person = graph.find(item => item['@type'] === 'Person');
    const webPage = graph.find(item => item['@id'] === canonical + '#webpage');
    assert.equal(person.name, '陳宥輔');
    assert.ok(['Yufu Chen', 'Tofu Chen'].every(alias => person.alternateName.includes(alias)));
    assert.ok(person.jobTitle.includes('新竹縣兒少代表'));
    assert.equal(webPage.about['@id'], person['@id']);
    assert.equal(await page.locator('#navigation a:visible').count(), 7);
    if (id === 'home' || id === 'identities') {
      const text = await page.locator('main').innerText();
      for (const keyword of ['陳宥輔', 'Yufu Chen', 'Tofu Chen', '新竹縣兒少代表']) assert.ok(text.includes(keyword));
    }
    if (id === 'journey') {
      for (const [date, title] of [
        ['2026-09-18', '115 年第 5 次例會'],
        ['2026-11-20', '115 年第 6 次例會'],
        ['2026-12-07', '115 年第 7 次例會'],
        ['2026-12-07', '兒促會兒少代表會前討論會議（會前會）'],
        ['2026-12-18', '列席新竹縣 115 年第 2 次兒童及少年福利促進委員會會議'],
      ]) {
        const entry = page.locator('summary').filter({ hasText: title });
        assert.equal(await entry.locator('time').getAttribute('datetime'), date);
        assert.ok(webPage.mainEntity.itemListElement.some(item => item.name === date + ' ' + title));
      }
    }
  }
});

test('Old bookmarks resolve to a shareable URL, preserving query parameters', async t => {
  const page = await open(t, 390);
  await page.goto(url + '?from=bookmark#journey');
  await page.waitForURL(url + 'journey/?from=bookmark');
  await page.locator('.timeline').waitFor();
});
