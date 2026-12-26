// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartGridDesign } from '../ChartGridDesign'
import type { ChartGridProps } from '../props'
import type { ChartGridClasses, ChartGridComponents, ChartGridExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartGrid (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props = reactive<ChartGridProps>({
      width: 300,
      height: 150,
      tickCountX: 3,
      tickCountY: 2,
      lineStyle: 'dashed'
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartGridDesign<
          ChartGridComponents,
          ChartGridExpose,
          ChartGridClasses,
          ChartGridProps
        >('d1.chartGrid', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartGrid': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('aria-hidden="true"')
    expect(html).toContain('d1-chartGrid--lineStyle--dashed')
    expect(html).toContain('viewBox="0 0 300 150"')
    expect(html).toContain('<line')
  })

  it('omits viewBox in SSR when width and height are omitted', async () => {
    const props = reactive<ChartGridProps>({
      tickCountX: 2,
      tickCountY: 2,
      lineStyle: 'dotted',
      showBaseline: true
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartGridDesign<
          ChartGridComponents,
          ChartGridExpose,
          ChartGridClasses,
          ChartGridProps
        >('d1.chartGrid', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartGrid': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartGrid--lineStyle--dotted')
    expect(html).toContain('d1-chartGrid--showBaseline')
    expect(html).not.toContain('viewBox=')
    expect(html).toContain('<line')
  })
})
