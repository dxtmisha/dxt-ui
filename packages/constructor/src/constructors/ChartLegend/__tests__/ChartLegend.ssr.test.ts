// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartLegendDesign } from '../ChartLegendDesign'
import type { ChartLegendProps } from '../props'
import type { ChartLegendClasses, ChartLegendComponents, ChartLegendExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartLegend (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartLegendProps>({
      items: [{ name: 'ssr', label: 'SSR Series', palette: 'teal' }]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartLegendDesign<
          ChartLegendComponents,
          ChartLegendExpose,
          ChartLegendClasses,
          ChartLegendProps
        >('d1.chartLegend', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartLegend': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="list"')
    expect(html).toContain('SSR Series')
  })
})
