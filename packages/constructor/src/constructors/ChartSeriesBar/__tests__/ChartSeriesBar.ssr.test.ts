// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesBarDesign } from '../ChartSeriesBarDesign'
import type { ChartSeriesBarProps } from '../props'
import type { ChartSeriesBarClasses, ChartSeriesBarComponents, ChartSeriesBarExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartSeriesBar (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartSeriesBarProps>({
      name: 'ssr-bar',
      width: 200,
      height: 100,
      data: [{ x: 1, y: 40 }, { x: 2, y: 80 }]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSeriesBarDesign<
          ChartSeriesBarComponents,
          ChartSeriesBarExpose,
          ChartSeriesBarClasses,
          ChartSeriesBarProps
        >('d1.chartSeriesBar', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesBar': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('<rect')
    expect(html).toContain('data-chart-focus="ssr-bar"')
  })
})
