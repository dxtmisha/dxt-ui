// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesScatterDesign } from '../ChartSeriesScatterDesign'
import type { ChartSeriesScatterProps } from '../props'
import type {
  ChartSeriesScatterClasses,
  ChartSeriesScatterComponents,
  ChartSeriesScatterExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartSeriesScatter (SSR)', () => {
  it('renders scatter points and labels cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartSeriesScatterProps>({
      name: 'ssr-scatter',
      label: 'SSR Scatter',
      shape: 'diamond',
      labelVisibility: 'edge',
      data: [
        { x: 1, y: 15, size: 5 },
        { x: 2, y: 45, size: 15 }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSeriesScatterDesign<
          ChartSeriesScatterComponents,
          ChartSeriesScatterExpose,
          ChartSeriesScatterClasses,
          ChartSeriesScatterProps
        >('d1.chartSeriesScatter', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesScatter': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartSeriesScatter__point')
    expect(html).toContain('polygon')
    expect(html).toContain('aria-hidden="true"')
  })
})
