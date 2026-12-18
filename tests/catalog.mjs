import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
const url = 'http://127.0.0.1:' + server.httpServer.address().port
const errors = []
let browser

async function visit(width, height) {
  const page = await browser.newPage({
    viewport: { width, height }, hasTouch: width < 720, isMobile: width < 720, reducedMotion: 'reduce'
  })
  page.setDefaultTimeout(5000)
  // The catalog tests check the embed URL without depending on external map tiles.
  await page.route('https://www.google.com/maps?*', route => route.fulfill({ contentType: 'text/html', body: '<body></body>' }))
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.url() + ' ' + response.status())
  })
  await page.goto(url)
  await page.locator('.hero').waitFor()
  await page.evaluate(() => document.fonts.ready)
  const location = page.locator('#lokacioni')
  const map = new URL(await location.locator('iframe').getAttribute('src'))
  const link = new URL(await location.locator('.action').getAttribute('href'))
  assert.equal(map.origin, 'https://www.google.com')
  assert.equal(map.searchParams.get('output'), 'embed')
  assert.equal(map.searchParams.get('hl'), 'sq')
  assert.ok(map.searchParams.get('q'))
  assert.equal(map.searchParams.get('q'), link.searchParams.get('query'))
  return page
}

async function checkProducts() {
  const page = await visit(390, 844)
  await page.locator('.hero .action').tap()
  const categories = page.locator('.category-buttons button')
  assert.deepEqual(await categories.allTextContents(), [
    '01Kuzhina', '02Dyer të brendshme', '03Dhoma gjumi', '04Ormanë',
    '05Dhoma dite', '06Ambiente pune', '07Paradhoma'
  ])
  assert.equal(await categories.first().getAttribute('aria-pressed'), 'true')
  await page.locator('.collection-main img[src$="kitchen-porcelain.webp"]').waitFor()
  await categories.last().tap()
  await page.locator('.collection-preview .halls').waitFor()
  await page.waitForFunction(() => {
    const rect = document.querySelector('.collection-preview').getBoundingClientRect()
    return rect.top >= 68 && rect.bottom <= innerHeight
  })
  await categories.nth(1).tap()
  await page.locator('.collection-row .swatches button').nth(1).tap()
  await page.locator('.collection-main img[src$="wide-olive.webp"]').waitFor()
  await page.locator('.collection-main').tap()
  const view = await page.locator('dialog[open] .product-view').boundingBox()
  const session = await page.context().newCDPSession(page)
  for (let i = 0; i <= 10; i++) {
    // Simulate a deliberate drag and release, allowing the finger to stop before lifting.
    await page.waitForTimeout(i === 10 ? 150 : 30)
    await session.send('Input.dispatchTouchEvent', {
      type: i === 0 ? 'touchStart' : i === 10 ? 'touchEnd' : 'touchMove',
      touchPoints: i === 10 ? [] : [{ x: view.x + view.width * (.2 + .06 * i), y: view.y + view.height / 2 }]
    })
  }
  await page.waitForURL('**/#produkt/door/0')
  await page.locator('dialog[open] .close').tap()
  await page.locator('dialog[open]').waitFor({ state: 'hidden' })
  await page.locator('.more').click()
  const cards = page.locator('.product')
  assert.equal(await cards.count(), 44)
  assert.equal(new Set(await cards.locator('h3').allInnerTexts()).size, await cards.count())
  let photos = 0
  let finishes = 0
  let retouched = 0
  const popup = page.locator('dialog[open]')
  for (const card of await cards.all()) {
    const name = await card.locator('h3').innerText()
    const cover = card.locator('.photo img').first()
    await cover.scrollIntoViewIfNeeded()
    await cover.evaluate(img => img.decode())
    assert.ok(await cover.evaluate(img => img.naturalWidth >= 600), name)
    await card.locator('.product-title').click()
    await popup.waitFor()
    assert.equal(await popup.locator('h2').innerText(), name)
    const colors = popup.locator('.swatches button')
    retouched += await popup.locator('.retouch-note').count()
    const samples = await colors.count()
    finishes += samples
    const count = Math.max(1, samples) + Math.max(0, (await popup.locator('.angle-list button').count()) - 1)
    const seen = new Set()
    for (let i = 0; i < count; i++) {
      if (i < samples) await colors.nth(i).click()
      else if (i > 0) await popup.locator('.angle-list button').nth(i - Math.max(0,samples - 1)).click()
      await page.waitForFunction(({i, previous}) => {
        const img = document.querySelector('dialog .photo img')
        return location.hash.endsWith('/' + i) && img.naturalWidth && !previous.includes(img.src)
      }, {i, previous: [...seen]})
      seen.add(await popup.locator('.photo img').first().evaluate(img => img.src))
      const inquiry = new URL(await popup.locator('.inquiry .action').getAttribute('href'))
      const message = inquiry.searchParams.get('text')
      assert.equal(inquiry.origin + inquiry.pathname, 'https://wa.me/38348805807')
      assert.ok(message.includes(name) && message.includes(page.url()))
      if (i < samples) assert.ok(message.includes(await colors.nth(i).getAttribute('title')))
      assert.ok(await popup.evaluate(el => el.clientWidth >= el.scrollWidth))
      photos++
    }
    await popup.locator('.close').click()
    await popup.waitFor({ state: 'hidden' })
  }
  assert.equal(photos, 123)
  assert.equal(retouched, 4)
  console.log('Checked ' + photos + ' product views and ' + finishes + ' finish selections.')
  await page.close()
}

async function checkNavigation() {
  const page = await visit(1440, 900)
  await page.locator('.hero .arrows button').last().click()
  await page.locator('.pin').click()
  const popup = page.locator('dialog[open]')
  await popup.locator('.swatches button').nth(2).click()
  assert.ok(page.url().endsWith('#produkt/kitchen/2'))
  await page.reload()
  await popup.waitFor()
  assert.equal(await popup.locator('.swatches [aria-pressed=true]').getAttribute('title'), 'Sherbelë')
  await popup.locator('.zoom').click()
  await page.locator('dialog.full').waitFor()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
  await popup.waitFor({ state: 'hidden' })
  await page.locator('.hero .action').click()
  await page.locator('.category-buttons button').nth(1).hover()
  await page.locator('.collection-preview .doors').waitFor()
  await page.locator('.category-buttons button').first().hover()
  await page.locator('.collection-preview .kitchens').waitFor()
  await page.locator('.lang > button').click()
  await page.getByText('English', { exact: true }).click()
  await page.reload()
  await page.locator('html[lang=en] .hero').waitFor()
  await page.locator('.desktop-links').getByRole('link', { name: 'Location' }).click()
  await page.waitForURL('**/#lokacioni')
  await page.locator('#lokacioni iframe[src*="hl=en"]').waitFor()
  for (const width of [1920, 1366, 1024, 900, 768, 720, 430, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 780 })
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow at ' + width)
  }
  await page.locator('.menu-toggle').click()
  await page.locator('.mobile-links').getByRole('link', { name: 'Location' }).click()
  await page.locator('.mobile-links').waitFor({ state: 'hidden' })
  await page.locator('.menu-toggle').click()
  await page.locator('.mobile-links summary').click()
  await page.locator('.mobile-links').getByRole('button', {name: 'Kitchens'}).click()
  await page.locator('.filters [aria-pressed=true]').filter({hasText:'Kitchens'}).waitFor()
  assert.equal(await page.locator('.product').count(), 12)
  await page.getByRole('button', { name: 'White breakfast island', exact: true }).click()
  await popup.locator('.angle-list button').last().click()
  await page.waitForURL('**/#produkt/alpine/3')
  await popup.locator('.zoom').click()
  await page.keyboard.press('ArrowRight')
  await page.waitForURL('**/#produkt/alpine/0')
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
  await popup.waitFor({ state: 'hidden' })
  await page.getByRole('button', { name: 'Kitchen with a grey peninsula', exact: true }).click()
  await popup.locator('.retouch-note').waitFor()
  await page.waitForFunction(() => {
    const img = document.querySelector('dialog .product-view img')
    return img?.naturalWidth && Math.abs(img.clientWidth / img.clientHeight - img.naturalWidth / img.naturalHeight) < .02
  })
  await page.keyboard.press('Escape')
  await popup.waitFor({ state: 'hidden' })
  await page.locator('.studio-images button').click()
  await page.waitForFunction(() => document.querySelector('video')?.readyState >= 2)
  await page.keyboard.press('Escape')
  await page.close()
  console.log('Checked navigation, language, zoom, showroom playback and responsive widths.')
}

try {
  browser = await chromium.launch({ channel: 'chrome', headless: true })
  await Promise.all([checkProducts(), checkNavigation()])
  assert.deepEqual(errors, [])
} finally {
  await browser?.close()
  server.httpServer.close()
}
