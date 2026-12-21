// @vitest-environment node
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { AnchorDesign } from '../AnchorDesign'
import { defaultsAnchor, type AnchorProps } from '../props'
import type { AnchorComponents } from '../types'

const MockSsrIcon = defineComponent({
  name: 'MockSsrIcon',
  props: {
    icon: { type: [String, Object], default: undefined }
  },
  setup(props) {
    return () => h('span', { 'class': 'ssr-icon', 'data-icon': String(props.icon ?? '') })
  }
})

const MockSsrTooltip = defineComponent({
  name: 'MockSsrTooltip',
  setup(_, { slots }) {
    return () => h('div', { class: 'ssr-tooltip' }, slots.control?.({ class: 'ssr-tooltip__control' }))
  }
})

/**
 * Renders AnchorDesign on the server to an HTML string.
 *
 * Рендерит AnchorDesign на сервере в HTML-строку.
 * @param props component properties / свойства компонента
 * @param components optional sub-components map / необязательная карта субкомпонентов
 * @returns rendered HTML string / отрендеренная HTML-строка
 */
async function renderAnchor(
  props: AnchorProps,
  components?: AnchorComponents
): Promise<string> {
  const storage: Record<string, unknown> = {}

  ServerStorage.reset()
  ServerStorage.init(() => storage)

  const AnchorComponent = defineComponent({
    setup() {
      const design = new AnchorDesign(
        'd1.anchor',
        {
          ...defaultsAnchor,
          ...props
        },
        components ? { components } : undefined
      )

      return design.render()
    }
  })

  return renderToString(createSSRApp(AnchorComponent))
}

describe('Anchor (SSR integration)', () => {
  afterEach(() => {
    ServerStorage.reset()
  })

  it('should run in Node without browser globals', () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')
    expect(typeof location).toBe('undefined')
  })

  it('should render navigation anchor with href and id without redundant tabindex or aria-current', async () => {
    const html = await renderAnchor({
      name: 'ssr-section',
      label: 'SSR Section'
    })

    expect(html).toContain('<a')
    expect(html).toContain('href="#ssr-section"')
    expect(html).toContain('id="ssr-section"')
    expect(html).not.toContain('aria-current="page"')
    expect(html).not.toContain('tabindex=')
    expect(html).toContain('SSR Section')
  })

  it('should render copy-mode anchor with role="button", icon, and tooltip wrapper in SSR', async () => {
    const html = await renderAnchor(
      {
        name: 'ssr-copy',
        label: 'Copy Link',
        isCopy: true,
        iconTag: 'tag'
      },
      {
        icon: MockSsrIcon,
        tooltip: MockSsrTooltip
      }
    )

    expect(html).toContain('ssr-tooltip')
    expect(html).toContain('ssr-tooltip__control')
    expect(html).toContain('ssr-icon')
    expect(html).toContain('data-icon="tag"')
    expect(html).toContain('role="button"')
    expect(html).toContain('Copy Link')
    expect(html).not.toContain('href="#ssr-copy"')
  })

  it('should render hidden anchor with aria-hidden="true"', async () => {
    const html = await renderAnchor({
      name: 'ssr-hidden',
      hide: true
    })

    expect(html).toContain('id="ssr-hidden"')
    expect(html).toContain('aria-hidden="true"')
  })

  it('should render empty comment when name is omitted', async () => {
    const html = await renderAnchor({
      label: 'No name'
    })

    expect(html).not.toContain('<a')
  })

  it('should support Unicode labels and numeric 0 label cleanly in SSR', async () => {
    const unicodeHtml = await renderAnchor({
      name: 'tiếng-việt',
      label: 'Раздел 1 — Tiếng Việt'
    })

    expect(unicodeHtml).toContain('href="#tiếng-việt"')
    expect(unicodeHtml).toContain('Раздел 1 — Tiếng Việt')

    const zeroHtml = await renderAnchor({
      name: 'zero-section',
      label: 0
    })

    expect(zeroHtml).toContain('href="#zero-section"')
    expect(zeroHtml).toContain('>0<')
  })

  it('should produce deterministic HTML across isolated server requests', async () => {
    const first = await renderAnchor({ name: 'det', label: 'Deterministic' })
    const second = await renderAnchor({ name: 'det', label: 'Deterministic' })

    expect(second).toBe(first)
  })
})
