// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import {
  type ConstrClasses,
  ServerStorage
} from '@dxtmisha/functional'

import { LinkDesign } from '../LinkDesign'
import type { LinkProps, LinkPropsBasic } from '../props'
import type { LinkClasses, LinkComponents, LinkExpose } from '../types'

const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: { type: [String, Object], default: undefined },
    start: { type: Boolean, default: false },
    end: { type: Boolean, default: false }
  },
  setup(props) {
    return () => h('span', {
      'class': 'mock-icon',
      'data-icon': typeof props.icon === 'string' ? props.icon : 'custom',
      'data-start': String(props.start),
      'data-end': String(props.end)
    })
  }
})

beforeEach(() => {
  expect(typeof window).toBe('undefined')
  expect(typeof document).toBe('undefined')
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('Link SSR (Server-Side Rendering)', () => {
  it('should render anchor with href, label, and both icons in SSR mode', async () => {
    const TestComponent = defineComponent({
      setup() {
        const props = reactive<LinkProps>({
          label: 'SSR Guide',
          labelId: 'ssr-link-label',
          href: 'https://example.com/ssr',
          icon: 'arrow_back',
          iconTrailing: 'arrow_forward'
        })

        const classesToken = computed<ConstrClasses>(() => ({
          main: {
            'd1-link': true
          }
        }))

        const design = new LinkDesign<
          LinkComponents,
          LinkExpose,
          LinkClasses,
          LinkProps
        >('d1.link', props, {
          classes: classesToken,
          components: {
            icon: MockIcon
          }
        })

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(TestComponent))

    expect(html).toContain('<a')
    expect(html).toContain('href="https://example.com/ssr"')
    expect(html).toContain('d1-a--static')
    expect(html).toContain('d1-link--icon')
    expect(html).toContain('id="ssr-link-label"')
    expect(html).toContain('SSR Guide')
    expect(html).toContain('data-icon="arrow_back"')
    expect(html).toContain('data-start="true"')
    expect(html).toContain('data-icon="arrow_forward"')
    expect(html).toContain('data-end="true"')
  })

  it('should render numeric 0 label, slot content, disabled/readonly states, and button role safely in SSR', async () => {
    const ZeroLink = defineComponent({
      setup() {
        const props = reactive<LinkPropsBasic>({ label: 0 })
        const design = new LinkDesign('d1.link', props)
        return design.render()
      }
    })

    const zeroHtml = await renderToString(createSSRApp(ZeroLink))
    expect(zeroHtml).toContain('>0</span>')
    expect(zeroHtml).toContain('role="button"')
    expect(zeroHtml).toContain('tabindex="0"')

    const DisabledLink = defineComponent({
      setup() {
        const props = reactive<LinkPropsBasic>({
          label: 'Disabled',
          href: '/disabled',
          disabled: true
        })
        const design = new LinkDesign('d1.link', props)
        return design.render()
      }
    })

    const disabledHtml = await renderToString(createSSRApp(DisabledLink))
    expect(disabledHtml).not.toContain('href="/disabled"')
    expect(disabledHtml).toContain('role="link"')
    expect(disabledHtml).toContain('aria-disabled="true"')
    expect(disabledHtml).toContain('tabindex="-1"')

    const ReadonlyLink = defineComponent({
      setup() {
        const props = reactive<LinkPropsBasic>({
          label: 'Readonly',
          href: '/readonly',
          readonly: true
        })
        const design = new LinkDesign('d1.link', props)
        return design.render()
      }
    })

    const readonlyHtml = await renderToString(createSSRApp(ReadonlyLink))
    expect(readonlyHtml).not.toContain('href="/readonly"')
    expect(readonlyHtml).toContain('role="link"')
    expect(readonlyHtml).toContain('aria-disabled="true"')
    expect(readonlyHtml).toContain('tabindex="0"')
  })

  it('should escape XSS payloads and render Unicode safely in SSR', async () => {
    const TestComponent = defineComponent({
      setup() {
        const props = reactive<LinkPropsBasic>({
          label: '<script>alert("xss")</script> Học tiếng Việt & Подробнее'
        })
        const design = new LinkDesign('d1.link', props)
        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(TestComponent))

    expect(html).not.toContain('<script>alert("xss")</script>')
    expect(html).toContain('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;')
    expect(html).toContain('Học tiếng Việt &amp; Подробнее')
  })
})
