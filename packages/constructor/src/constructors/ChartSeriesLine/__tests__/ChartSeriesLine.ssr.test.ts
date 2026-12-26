// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesLineDesign } from '../ChartSeriesLineDesign'
import type { ChartSeriesLineProps } from '../props'
import type { ChartSeriesLineClasses, ChartSeriesLineComponents, ChartSeriesLineExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartSeriesLine (SSR)', () => {
  it('renders cleanly in Node with deterministic gradient IDs', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartSeriesLineProps>({
      name: 'ssr-line',
      width: 200,
      height: 100,
      data: [
        { x: 1, y: 10 },
        { x: 2, y: 50 }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSeriesLineDesign<
          ChartSeriesLineComponents,
          ChartSeriesLineExpose,
          ChartSeriesLineClasses,
          ChartSeriesLineProps
        >('d1.chartSeriesLine', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesLine': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('<linearGradient')
    expect(html).toContain('<path')
    expect(html).toContain('<circle')
  })
})
