// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartRadarSimpleDesign } from '../ChartRadarSimpleDesign'
import type { ChartRadarSimpleProps } from '../props'
import type {
  ChartRadarSimpleClasses,
  ChartRadarSimpleComponents,
  ChartRadarSimpleExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartRadarSimple (SSR)', () => {
  it('renders radar web and polygons cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartRadarSimpleProps>({
      axes: [{ label: 'A' }, { label: 'B' }, { label: 'C' }, { label: 'D' }],
      data: [{ name: 's1', label: 'Series 1', values: [40, 80, 60, 90] }]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartRadarSimpleDesign<
          ChartRadarSimpleComponents,
          ChartRadarSimpleExpose,
          ChartRadarSimpleClasses,
          ChartRadarSimpleProps
        >('d1.chartRadarSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartRadarSimple': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartRadarSimple__grid')
    expect(html).toContain('d1-chartRadarSimple__area')
    expect(html).toContain('Series 1')
  })
})
