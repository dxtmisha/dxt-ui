// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartFunnelSimpleDesign } from '../ChartFunnelSimpleDesign'
import type { ChartFunnelSimpleProps } from '../props'
import type {
  ChartFunnelSimpleClasses,
  ChartFunnelSimpleComponents,
  ChartFunnelSimpleExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartFunnelSimple (SSR)', () => {
  it('renders funnel stages cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartFunnelSimpleProps>({
      ariaLabel: 'SSR funnel',
      data: [
        { label: 'Step 1', value: 200 },
        { label: 'Step 2', value: 100 }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartFunnelSimpleDesign<
          ChartFunnelSimpleComponents,
          ChartFunnelSimpleExpose,
          ChartFunnelSimpleClasses,
          ChartFunnelSimpleProps
        >('d1.chartFunnelSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartFunnelSimple': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartFunnelSimple__bar')
    expect(html).toContain('Step 1')
    expect(html).toContain('50%')
  })
})
