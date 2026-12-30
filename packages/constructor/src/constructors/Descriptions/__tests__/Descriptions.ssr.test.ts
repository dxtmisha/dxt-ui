// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { TextInclude } from '../../../classes/TextInclude'
import { DescriptionsCopy } from '../DescriptionsCopy'
import { DescriptionsDesign } from '../DescriptionsDesign'
import type { DescriptionsProps } from '../props'
import type { DescriptionsClasses, DescriptionsComponents, DescriptionsExpose } from '../types'
import { TestDescriptions } from './testComponents'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
  vi.restoreAllMocks()
})

describe('Descriptions (SSR)', () => {
  it('renders PropertyValue microdata deterministically in Node SSR without warnings', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    const Host = defineComponent({
      setup() {
        const props: DescriptionsProps = {
          schema: true,
          colon: true,
          items: [
            { label: 'Material', value: 'Oak' },
            { label: 'Height', value: '80 cm' }
          ]
        }
        const classes = computed<ConstrClasses>(() => ({
          main: { 'd1-descriptions': true }
        }))
        const design = new DescriptionsDesign<
          DescriptionsComponents,
          DescriptionsExpose,
          DescriptionsClasses,
          DescriptionsProps
        >(
          'd1.descriptions',
          props,
          { classes }
        )

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(Host))

    expect(html).toContain('itemprop="additionalProperty"')
    expect(html).toContain('itemtype="https://schema.org/PropertyValue"')
    expect(html).toContain('itemprop="name" content="Material"')
    expect(html).toContain('itemprop="value"')
    expect(html).toContain('>Oak<')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })

  it('renders full layout, multi-column spans, striping, dotted leaders, copy buttons, slots, and skeleton on the server', async () => {
    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    const fullHtml = await renderToString(createSSRApp({
      render: () => h(
        TestDescriptions,
        {
          label: 'Product specifications',
          labelId: 'ssr-specs-title',
          description: 'Verified metadata',
          columns: 2,
          bordered: true,
          dotted: true,
          striped: true,
          compact: true,
          items: [
            { key: 'sku', label: 'SKU', value: 'APL-4092', copyable: true },
            { key: 'weight', label: 'Weight', value: '1.2 kg' },
            { key: 'origin', label: 'Origin', value: 'Dalat, Vietnam', span: 2 },
            { key: 'secret', label: 'Internal', value: 'Hidden', hide: true }
          ]
        },
        {
          extra: () => h('span', 'Verified'),
          default: () => h('p', 'Footer note')
        }
      )
    }))

    expect(fullHtml).toContain('role="region"')
    expect(fullHtml).toContain('aria-labelledby="ssr-specs-title"')
    expect(fullHtml).toContain('id="ssr-specs-title"')
    expect(fullHtml).toContain('--d1-descriptions-sys-columns:2')
    expect(fullHtml).toContain('--d1-descriptions-sys-span:2')
    expect(fullHtml).toContain('d1-descriptions--bordered')
    expect(fullHtml).toContain('d1-descriptions--dotted')
    expect(fullHtml).toContain('d1-descriptions--striped')
    expect(fullHtml).toContain('d1-descriptions--compact')
    expect(fullHtml).toContain('d1-descriptions--even')
    expect(fullHtml).toContain('d1-descriptions__leader')
    expect(fullHtml).toContain('d1-descriptions__copy')
    expect(fullHtml).toContain('aria-label="Copy: SKU"')
    expect(fullHtml).toContain('data-icon="content_copy"')
    expect(fullHtml).toContain('Verified')
    expect(fullHtml).toContain('Footer note')
    expect(fullHtml).not.toContain('Internal')

    const skeletonHtml = await renderToString(createSSRApp({
      render: () => h(TestDescriptions, {
        label: 'Loading specs',
        bordered: true,
        dotted: true,
        isSkeleton: true,
        items: [{ label: 'SKU', value: 'APL-4092', copyable: true }]
      })
    }))

    expect(skeletonHtml).toContain('d1-skeleton__border')
    expect(skeletonHtml).toContain('d1-skeleton__text')
    expect(skeletonHtml).toContain('d1-skeleton__textVariant')
    expect(skeletonHtml).toContain('d1-skeleton__none')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })

  it('produces deterministic IDs and isolates TextInclude overrides across ServerStorage requests', async () => {
    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    const renderWithStorage = async (
      storage: Record<string, unknown>,
      customCopyText?: string
    ): Promise<string> => {
      ServerStorage.reset()
      ServerStorage.init(() => storage)

      if (customCopyText) {
        TextInclude.initText({ copy: customCopyText })
      }

      return renderToString(createSSRApp({
        render: () => h(TestDescriptions, {
          label: 'Order',
          items: [{ label: 'Order ID', value: 'ORD-1', copyable: true }]
        })
      }))
    }

    const firstRequestHtml = await renderWithStorage({}, 'Скопировать')
    const secondRequestHtml = await renderWithStorage({})
    const thirdRequestHtml = await renderWithStorage({})

    expect(firstRequestHtml).toContain('aria-label="Скопировать: Order ID"')
    expect(secondRequestHtml).toContain('aria-label="Copy: Order ID"')
    expect(secondRequestHtml).not.toContain('Скопировать')

    // Deterministic output across identical clean SSR requests
    expect(secondRequestHtml).toBe(thirdRequestHtml)

    // Matching label id and aria-labelledby
    const labelledByMatch = secondRequestHtml.match(/aria-labelledby="([^"]+)"/)
    expect(labelledByMatch).not.toBeNull()
    expect(secondRequestHtml).toContain(`id="${labelledByMatch![1]}"`)

    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })

  it('guards DescriptionsCopy cleanly in Node SSR without browser APIs or timers', async () => {
    const emits = vi.fn()
    const copy = new DescriptionsCopy(emits)

    await copy.copy('sku', { label: 'SKU', value: 'APL-4092', copyable: true })

    expect(copy.isCopied('sku')).toBe(false)
    expect(copy.copiedKey.value).toBeUndefined()
    expect(emits).not.toHaveBeenCalled()
  })
})
