// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { computed, createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { DescriptionsDesign } from '../DescriptionsDesign'
import type { DescriptionsProps } from '../props'
import type { DescriptionsClasses, DescriptionsComponents, DescriptionsExpose } from '../types'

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
})
