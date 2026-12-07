import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import vue from '@vitejs/plugin-vue';

let server;
let browser;
let url;
before(async () => {
  server = await createServer({
    root: fileURLToPath(new URL('../', import.meta.url)),
    configFile: false,
    plugins: [vue()],
    server: { host: '127.0.0.1', port: 0 },
  });
  await server.listen();
  url = 'http://127.0.0.1:' + server.httpServer.address().port + '/tests/fixtures/';
  browser = await chromium.launch({ channel: process.env.FANGLY_BROWSER || 'msedge' });
});
after(async () => {
  await browser?.close();
  await server?.close();
});

async function fixture(t) {
  const page = await browser.newPage();
  page.setDefaultTimeout(6000);
  t.after(() => page.close());
  await page.goto(url);
  await page.getByRole('button', { name: 'Filter' }).waitFor();
  return page;
}

test('named form controls and the submitter contribute successful entries', async (t) => {
  const page = await fixture(t);
  await page.getByRole('button', { name: 'Submit' }).click();
  assert.deepEqual(JSON.parse(await page.locator('#form-result').textContent()), [
    ['kind', 'A'],
    ['many', 'B'],
    ['many', 'A'],
    ['due', '2026-12-01'],
    ['path', 'east'],
    ['path', 'bay'],
    ['action', 'save'],
  ]);
  assert.equal(await page.getByRole('slider', { name: /Volume/ }).count(), 1);
});

test('pagination and selection models stay in sync with their displayed values', async (t) => {
  const page = await fixture(t);
  await page.getByRole('button', { name: 'Filter' }).click();
  assert.equal(await page.locator('#page').textContent(), '1');
  assert.equal(await page.locator('#selection').textContent(), 'First/First/First');
  await page.getByRole('button', { name: 'Remove first' }).click();
  assert.equal(await page.locator('#selection').textContent(), 'Second/Second/Second');
});

test('modal and drawer overlays can receive real clicks and native close permits reopening', async (t) => {
  const page = await fixture(t);
  const button = (name) => page.getByRole('button', { name, exact: true });
  await button('Open modal').click();
  await button('Actions').click();
  await button('Nested menu').click();
  await page.getByRole('menuitem', { name: 'Apply' }).click();
  assert.equal(await page.locator('#picked').textContent(), 'Apply');
  await button('Notify').click();
  await page.getByText('Saved', { exact: true }).waitFor();
  await page.locator('.fl-toast button').click();
  await button('Native close').click();
  await button('Open modal').click();
  await button('Native close').click();
  await button('Open drawer').click();
  await button('Drawer menu').click();
  await page.getByRole('menuitem', { name: 'Apply' }).click();
});
