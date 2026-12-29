// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartSparklineDesign } from '../ChartSparklineDesign'
import type { ChartSparklineProps } from '../props'
import type {
  ChartSparklineClasses,
  ChartSparklineComponents,
  ChartSparklineExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartSparkline (SSR)', () => {
  it('renders area and bar sparklines cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartSparklineProps>({
      ariaLabel: 'SSR sparkline',
      variant: 'area',
      data: [5, 12, 9, 20]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSparklineDesign<
          ChartSparklineComponents,
          ChartSparklineExpose,
          ChartSparklineClasses,
          ChartSparklineProps
        >('d1.chartSparkline', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSparkline': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartSparkline__path')
    expect(html).toContain('linearGradient')
    expect(html).toContain('SSR sparkline')
  })

  it('defers sparkline SVG rendering during SSR when clientOnly is true', async () => {
    const props = reactive<ChartSparklineProps>({
      ariaLabel: 'Client Only Sparkline',
      variant: 'area',
      clientOnly: true,
      data: [5, 12, 9, 20]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSparklineDesign<
          ChartSparklineComponents,
          ChartSparklineExpose,
          ChartSparklineClasses,
          ChartSparklineProps
        >('d1.chartSparkline', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSparkline': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('aria-label="Client Only Sparkline"')
    expect(html).not.toContain('d1-chartSparkline__path')
    expect(html).not.toContain('<svg')
  })
})
