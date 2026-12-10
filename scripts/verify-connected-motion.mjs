import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4173';
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--no-sandbox'],
});

async function pixels(page, canvas, target, minimum = 80) {
  await page.waitForFunction(({ canvas, target, minimum }) => {
    const el = document.querySelector(canvas);
    const card = document.querySelector(target);
    if (!el || !card) return false;
    const bounds = el.getBoundingClientRect();
    const box = card.getBoundingClientRect();
    const sx = el.width / bounds.width;
    const sy = el.height / bounds.height;
    const startX = Math.max(0, Math.floor((box.left - bounds.left - 70) * sx));
    const startY = Math.max(0, Math.floor((box.top - bounds.top - 70) * sy));
    const endX = Math.min(el.width, Math.ceil((box.right - bounds.left + 70) * sx));
    const endY = Math.min(el.height, Math.ceil((box.bottom - bounds.top + 70) * sy));
    if (endX <= startX || endY <= startY) return false;
    const image = el.getContext('2d').getImageData(startX, startY, endX - startX, endY - startY);
    let outside = 0;
    for (let i = 3; i < image.data.length; i += 4) {
      if (image.data[i] < 22) continue;
      const index = (i - 3) / 4;
      const x = bounds.left + (startX + index % image.width) / sx;
      const y = bounds.top + (startY + Math.floor(index / image.width)) / sy;
      if (x < box.left || x >= box.right || y < box.top || y >= box.bottom) outside++;
    }
    return outside >= minimum;
  }, { canvas, target, minimum }, { timeout: 5000 });
}

try {
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const page = await desktop.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base + '/', { waitUntil: 'domcontentloaded' });
  const gameCard = '.hero-feature';
  const gameField = '.games-site .hero canvas.df-ambient__interaction';
  await page.locator(gameCard).hover();
  await pixels(page, gameField, gameCard);
  const canvas = page.locator(gameField);
  assert.equal(await canvas.evaluate(el => getComputedStyle(el).pointerEvents), 'none');
  const cardInterior = await canvas.evaluate((el, target) => {
    const bounds = el.getBoundingClientRect();
    const box = document.querySelector(target).getBoundingClientRect();
    const x = Math.floor((box.left + box.width / 2 - bounds.left) * el.width / bounds.width);
    const y = Math.floor((box.top + box.height / 2 - bounds.top) * el.height / bounds.height);
    return el.getContext('2d').getImageData(x, y, 1, 1).data[3];
  }, gameCard);
  assert.equal(cardInterior, 0, 'The field should stay outside the active card');
  const featured = page.locator('.hero-feature-content h3');
  const previous = await featured.textContent();
  await page.getByRole('button', { name: 'Next featured project' }).click();
  assert.notEqual(await featured.textContent(), previous);
  await pixels(page, gameField, gameCard);

  await page.goto(base + '/web/projects', { waitUntil: 'domcontentloaded' });
  const webField = '.web-projects-section canvas.df-ambient__interaction';
  const card = '.web-project-card:first-child';
  const second = '.web-project-card:nth-child(2)';
  const toggle = page.locator(card).getByRole('button', { name: 'Expand preview' });
  await toggle.scrollIntoViewIfNeeded();
  await page.keyboard.press('Tab');
  await toggle.focus();
  assert(await toggle.evaluate(el => el.matches(':focus-visible')));
  await pixels(page, webField, card);
  await page.locator(second).hover();
  await pixels(page, webField, second);
  await pixels(page, webField, card);
  await page.mouse.move(0, 0);
  await toggle.blur();
  const width = await page.locator('.web-project-grid--interactive').evaluate(el => el.getBoundingClientRect().width);
  await page.waitForFunction(({ target, width }) => document.querySelector(target).getBoundingClientRect().width < width * .51,
    { target: card, width }, { timeout: 5000 });
  // Activate without hovering or focusing, so the click pulse is measured on its own.
  await toggle.evaluate(button => button.click());
  await pixels(page, webField, card);
  await page.waitForFunction(({ target, width }) => document.querySelector(target).getBoundingClientRect().width > width * .61,
    { target: card, width }, { timeout: 5000 });
  await page.waitForFunction(target => {
    const el = document.querySelector(target);
    const data = el.getContext('2d').getImageData(0, 0, el.width, el.height).data;
    return !data.some((value, index) => index % 4 === 3 && value);
  }, webField, { timeout: 5000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator(card).hover();
  assert.equal(await page.locator(webField).evaluate(el => getComputedStyle(el).display), 'none');
  assert.deepEqual(errors, []);
  await desktop.close();

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const phone = await mobile.newPage();
  await phone.goto(base + '/web/projects', { waitUntil: 'domcontentloaded' });
  const mobileToggle = phone.locator(card).getByRole('button', { name: 'Expand preview' });
  await mobileToggle.tap();
  assert.equal(await phone.locator(card).getByRole('button', { name: 'Reduce preview' }).getAttribute('aria-pressed'), 'true');
  await pixels(phone, webField, card, 28);
  assert.equal(await phone.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await mobile.close();
  console.log('Connected background passed hover, bounds, click, keyboard, concurrent targets, expansion, touch and reduced motion.');
} finally {
  await browser.close();
}
