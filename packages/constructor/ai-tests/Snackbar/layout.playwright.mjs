// Run with node --test after starting the demo on port 5197.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chromium, firefox, webkit } from 'playwright'

for (const engine of [chromium, firefox, webkit]) {
  test(`Snackbar responsive overrides in ${engine.name()}`, async (context) => {
    const browser = await engine.launch(engine === chromium ? { channel: 'chrome' } : {})
    context.after(() => browser.close())
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.goto('http://127.0.0.1:5197/component-snackbar', { waitUntil: 'domcontentloaded' })

    const click = label => page.getByText(label, { exact: true }).click()
    const items = page.locator('[data-snackbar-item]')
    const container = page.locator('.d1-snackbar')
    const resize = width => page.setViewportSize({ width, height: 900 })

    await click('vertical: top')
    await click('horizontal: left')
    await click('origin: topToBottom')
    await click('Push Placement Toast')
    await items.first().waitFor()
    await items.first().evaluate(element => Promise.all(element.getAnimations().map(animation => animation.finished)))

    for (const width of [1440, 769, 768, 767, 375]) {
      await resize(width)
      const position = await items.first().boundingBox()
      assert.ok(position.x < 32 && position.y < 32, `Expected top left at ${width}px`)
      assert.equal(await container.evaluate(element =>
        getComputedStyle(element).getPropertyValue('--d1-snackbar-transformPreparation')
      ), 'translateY(-64px)')
    }

    await click('horizontal: block')
    assert.ok((await container.boundingBox()).width > 320)
    await click('Clear Placement')
    await items.first().waitFor({ state: 'detached' })

    await click('Push 5 Toasts')
    for (const width of [767, 768, 769]) {
      await resize(width)
      for (const limit of [1, 2, 4, 6, 8]) {
        await click(`limit: ${limit}`)
        assert.equal(await items.filter({ visible: true }).count(), Math.min(5, limit))
      }
    }

    await click('Clear Batch')
    await items.first().waitFor({ state: 'detached' })
    await click('Push Sticky (No Close)')
    await items.first().waitFor()
    await items.first().evaluate(element => Promise.all(element.getAnimations().map(animation => animation.finished)))
    assert.ok((await items.first().boundingBox()).y > 700)
    await resize(767)
    assert.ok((await items.first().boundingBox()).y < 32)
  })
}
