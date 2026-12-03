import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Browser, HTTPResponse, Page } from 'puppeteer'
import { BrowserItem } from '../BrowserItem'

class TestBrowserItem extends BrowserItem {
  public setMockBrowser(browser: Browser) {
    this.browser = browser
  }

  public testGetOutputPath(outputPath: string, index?: number, max?: number) {
    return this.getOutputPath(outputPath, index, max)
  }

  public testSaveScreenshot(path: string) {
    return this.saveScreenshot(path)
  }

  public testToConsole(text: string) {
    this.toConsole(text)
  }
}

function createMockPage(options: { ok?: boolean, status?: number } = {}) {
  const { ok = true, status = 200 } = options
  const response = {
    ok: vi.fn(() => ok),
    status: vi.fn(() => status)
  } as unknown as HTTPResponse

  const page = {
    evaluateOnNewDocument: vi.fn().mockResolvedValue(undefined),
    setViewport: vi.fn().mockResolvedValue(undefined),
    on: vi.fn(),
    goto: vi.fn().mockResolvedValue(response),
    evaluate: vi.fn().mockResolvedValue(undefined),
    screenshot: vi.fn().mockResolvedValue(undefined)
  } as unknown as Page

  const browser = {
    newPage: vi.fn().mockResolvedValue(page)
  } as unknown as Browser

  return { browser, page, response }
}

describe('BrowserItem', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('computes options and properties with defaults and overrides', () => {
    const item = new BrowserItem('http://localhost:3000', {
      format: 'png',
      width: 1200,
      height: 800,
      quality: 90,
      fullPage: true,
      timeout: 5000
    })

    expect(item.format).toBe('png')
    expect(item.width).toBe(1200)
    expect(item.height).toBe(800)
    expect(item.quality).toBe(90)
    expect(item.fullPage).toBe(true)
    expect(item.disableAnimations).toBe(true)
    expect(item.timeout).toBe(5000)
    expect(item.extension).toBe('.png')

    const withAnimations = new BrowserItem('http://localhost:3000', {
      disableAnimations: false
    })
    expect(withAnimations.disableAnimations).toBe(false)
  })

  it('computes jpeg extension as .jpg', () => {
    const item = new BrowserItem('http://localhost:3000', {
      format: 'jpeg'
    })
    expect(item.extension).toBe('.jpg')
  })

  it('formats output file paths for sliced and fullPage modes', () => {
    const sliced = new TestBrowserItem('http://localhost:3000', {
      format: 'webp',
      fullPage: false
    })
    expect(sliced.testGetOutputPath('out/shot', 2, 4)).toBe('out/shot-4_2.webp')

    const full = new TestBrowserItem('http://localhost:3000', {
      format: 'png',
      fullPage: true
    })
    expect(full.testGetOutputPath('out/shot', 1, 1)).toBe('out/shot.png')
  })

  it('resets internal states on reset()', async () => {
    const item = new BrowserItem('http://localhost:3000')
    const res = await item.reset()
    expect(res).toBe(item)
  })

  it('disables CSS animations via evaluateOnNewDocument and defers tall viewport expansion until after goto()', async () => {
    const { browser, page, response } = createMockPage()
    const item = new TestBrowserItem('http://localhost:5173', {
      width: 1920,
      height: 1024 * 12
    })
    item.setMockBrowser(browser)

    const loadedResponse = await item.getResponse()

    expect(loadedResponse).toBe(response)
    expect(page.evaluateOnNewDocument).toHaveBeenCalledTimes(1)
    expect(page.evaluateOnNewDocument).toHaveBeenCalledWith(
      expect.any(Function),
      'data-dxt-disable-animations',
      expect.stringContaining('animation: none !important')
    )
    expect(page.setViewport).toHaveBeenNthCalledWith(1, {
      width: 1920,
      height: 1080
    })
    expect(page.goto).toHaveBeenCalledWith('http://localhost:5173', {
      waitUntil: item.waitUntil,
      timeout: item.timeout
    })
    expect(page.evaluate).toHaveBeenCalledTimes(1)
    expect(page.setViewport).toHaveBeenNthCalledWith(2, {
      width: 1920,
      height: 1024 * 12
    })
  })

  it('skips animation disabling when disableAnimations is false and avoids second viewport resize for heights <= 1080', async () => {
    const { browser, page } = createMockPage()
    const item = new TestBrowserItem('http://localhost:5173', {
      width: 1280,
      height: 800,
      disableAnimations: false
    })
    item.setMockBrowser(browser)

    await item.getResponse()

    expect(page.evaluateOnNewDocument).not.toHaveBeenCalled()
    expect(page.setViewport).toHaveBeenCalledTimes(1)
    expect(page.setViewport).toHaveBeenCalledWith({
      width: 1280,
      height: 800
    })
  })

  it('passes the disable-animations marker attribute to getStyles() and compresses CSS output', async () => {
    const { browser, page } = createMockPage()
    vi.mocked(page.evaluate).mockResolvedValueOnce(
      '/* comment */ .app { color: red; width: calc(100% + 4px); background: url("data:image/webp;base64,UklGRhTR=="); }\n.parent :hover { opacity: 0.5; }'
    )
    const item = new TestBrowserItem('http://localhost:5173')
    item.setMockBrowser(browser)

    const styles = await item.getStyles()

    expect(styles).toBe(
      '.app{color:red;width:calc(100% + 4px);background:url("data:image/webp;base64,...")}\n.parent :hover{opacity:0.5}'
    )
    expect(page.evaluate).toHaveBeenCalledWith(
      expect.any(Function),
      'data-dxt-disable-animations'
    )
  })

  it('compresses HTML body output by stripping non-visual tags, comments, base64 payloads, and redundant whitespace', async () => {
    const { browser, page } = createMockPage()
    vi.mocked(page.evaluate).mockResolvedValueOnce(
      '  <div>  <!-- vue --> <script>alert(1)</script><style>.x{}</style><img src="data:image/png;base64,AAAA==">  <span>  Hello   world  </span>  </div>  '
    )
    const item = new TestBrowserItem('http://localhost:5173')
    item.setMockBrowser(browser)

    const body = await item.getBody()

    expect(body).toBe('<div><img src="data:image/png;base64,..."><span> Hello world </span></div>')
  })

  it('passes optimizeForSpeed: false when saving screenshots', async () => {
    const { browser, page } = createMockPage()
    const item = new TestBrowserItem('http://localhost:5173', {
      format: 'webp',
      quality: 60
    })
    item.setMockBrowser(browser)

    await item.testSaveScreenshot('out/shot.webp')

    expect(page.screenshot).toHaveBeenCalledWith({
      path: 'out/shot.webp',
      type: 'webp',
      quality: 60,
      fullPage: false,
      optimizeForSpeed: false
    })
  })
})
