// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { Icons, ServerStorage } from '@dxtmisha/functional'
import { ImageDesign } from '../ImageDesign'
import type { ImageProps } from '../props'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})
afterEach(() => {
  vi.restoreAllMocks()
  ServerStorage.reset()
})

/**
 * Renders the full Image component in an environment without browser globals.
 *
 * Рендерит полный компонент Image в окружении без браузерных глобальных объектов.
 * @param properties component properties / свойства компонента
 * @returns server HTML / серверный HTML
 */
async function renderImage(properties: ImageProps): Promise<string> {
  const props = reactive({ lazy: false, preloadOffset: '1024px', ...properties })
  return renderToString(createSSRApp({
    setup() {
      const design = new ImageDesign('test.image', props)
      return design.render()
    }
  }))
}

describe('Image (SSR)', () => {
  describe('Standard functional requirements (Happy path)', () => {
    it.each([
      ['$home', 'home'],
      ['material-home', 'home'],
      ['f-vn', 'ui-sys-flags--VN']
    ])('should render %s without accessing browser image APIs', async (value, expected) => {
      expect(await renderImage({ value })).toContain(expected)
      expect(typeof document).toBe('undefined')
      expect(typeof Image).toBe('undefined')
    })

    it.each([
      ['filled-home', 'material-icons'],
      ['two-tone-home', 'material-icons-two-tone']
    ])('should render %s with its icon font class in SSR', async (value, fontClass) => {
      const html = await renderImage({ value, alt: 'Home' })

      expect(html).toContain(fontClass)
      expect(html).toContain('>home</span>')
      expect(html).toContain('aria-label="Home"')
    })

    it('should render a flag as a stretched image in server HTML', async () => {
      Icons.add('flag-vn', '/flags/vn.svg')

      const html = await renderImage({ value: 'flag-vn' })

      expect(html).toContain('<image href="/flags/vn.svg"')
      expect(html).toContain('preserveAspectRatio="none"')
      expect(html).not.toContain('background-image')
    })

    it('should strip the explicit source marker in native server HTML', async () => {
      const html = await renderImage({ value: 'image:photo.png', tagImg: true, alt: 'Photo' })
      expect(html).toContain('src="photo.png"')
      expect(html).toContain('alt="Photo"')
      expect(html).not.toContain('src="image:')
    })

    it('should preserve the native lazy URL for the browser in img mode', async () => {
      const html = await renderImage({ value: '/photo.png', tagImg: true, lazy: true })
      expect(html).toContain('src="/photo.png"')
      expect(html).toContain('loading="lazy"')
    })

    it('should render picture sources and color values in SSR without browser globals', async () => {
      const pictureHtml = await renderImage({
        value: '/photo.png',
        tagImg: true,
        picture: [{ srcset: '/mobile.webp', media: '(max-width: 600px)', type: 'image/webp' }]
      })
      expect(pictureHtml).toContain('<picture')
      expect(pictureHtml).toContain('srcset="/mobile.webp"')

      const colorHtml = await renderImage({ value: '#ff0000' })
      expect(colorHtml).toContain('background-color:#ff0000')
    })
  })

  describe('CSS isolation during server rendering', () => {
    it.each([false, true])('should reject injected positions on both axes with tagImg=%s', async (tagImg) => {
      const html = await renderImage({
        value: '/photo.png',
        tagImg,
        x: '25%;position:fixed',
        y: 'top;inset:0'
      })

      expect(html).not.toContain('position:fixed')
      expect(html).not.toContain('inset:0')
      expect(html).toContain(tagImg ? 'object-position:center center' : 'background-position-x:center')
      expect(html).toContain(tagImg ? '--sys-transform-originY:center' : 'background-position-y:center')
    })

    it.each(['background-image', 'mask-image'])('should keep injected declarations inside the %s URL', async (property) => {
      const source = '/photo.png");position:fixed;inset:0;z-index:10000;background-image:url("/cover.png'
      const encoded = '/photo.png%22);position:fixed;inset:0;z-index:10000;background-image:url(%22/cover.png'
      vi.spyOn(Icons, 'getAsync').mockReturnValue(source)

      const html = await renderImage({ value: property === 'mask-image' ? '@home' : source })

      expect(html).toContain(`${property}:url(&quot;${encoded}&quot;)`)
      expect(html).not.toContain('&quot;);position:fixed')
    })

    it('should keep the original native src and escape only HTML attribute delimiters', async () => {
      const html = await renderImage({ value: '/ảnh/photo"1.png?a=%22&b=2', tagImg: true })
      expect(html).toContain('src="/ảnh/photo&quot;1.png?a=%22&amp;b=2"')
    })
  })

  describe('Empty, whitespace-only, and nullish inputs', () => {
    it.each([undefined, null, ''])('should render empty server markup for %j without throwing', async (value) => {
      const html = await renderImage({ value })
      expect(html).toContain('<span')
      expect(html).toContain('aria-hidden="true"')
    })
  })

  describe('Invalid arguments, structural mutations, and non-standard types', () => {
    it('should render Unicode alt text and icon names safely in SSR', async () => {
      const html = await renderImage({ value: '$дом_圖標', alt: 'Ảnh đại diện 🇻🇳' })
      expect(html).toContain('дом_圖標')
      expect(html).toContain('aria-label="Ảnh đại diện 🇻🇳"')
    })
  })

  describe('Statefulness, isolation, and lifecycle cleanup', () => {
    it('should not expose a deferred background source in server HTML when lazy is enabled', async () => {
      const html = await renderImage({ value: '/private-photo.png', lazy: true })
      expect(html).not.toContain('/private-photo.png')
      expect(html).not.toContain('background-image')
    })
  })
})
