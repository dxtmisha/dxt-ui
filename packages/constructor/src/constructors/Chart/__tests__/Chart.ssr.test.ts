// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartGridDesign, type ChartGridClasses, type ChartGridComponents, type ChartGridExpose, type ChartGridProps } from '../../ChartGrid'
import { ChartSeriesLineDesign, type ChartSeriesLineClasses, type ChartSeriesLineComponents, type ChartSeriesLineExpose, type ChartSeriesLineProps } from '../../ChartSeriesLine'
import { ChartLegendDesign, type ChartLegendClasses, type ChartLegendComponents, type ChartLegendExpose, type ChartLegendProps } from '../../ChartLegend'
import { ChartDesign } from '../ChartDesign'
import type { ChartProps } from '../props'
import type { ChartClasses, ChartComponents, ChartExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

const SsrChartGrid = defineComponent({
  setup() {
    const design = new ChartGridDesign<ChartGridComponents, ChartGridExpose, ChartGridClasses, ChartGridProps>(
      'd1.chartGrid',
      {},
      { classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartGrid': true } })) }
    )
    return design.render()
  }
})

const SsrChartSeriesLine = defineComponent({
  props: ['name', 'label', 'data'],
  setup(props) {
    const design = new ChartSeriesLineDesign<ChartSeriesLineComponents, ChartSeriesLineExpose, ChartSeriesLineClasses, ChartSeriesLineProps>(
      'd1.chartSeriesLine',
      props as ChartSeriesLineProps,
      { classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesLine': true } })) }
    )
    return design.render()
  }
})

const SsrChartLegend = defineComponent({
  setup() {
    const design = new ChartLegendDesign<ChartLegendComponents, ChartLegendExpose, ChartLegendClasses, ChartLegendProps>(
      'd1.chartLegend',
      {},
      { classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartLegend': true } })) }
    )
    return design.render()
  }
})

describe('Chart (SSR)', () => {
  it('renders master Chart and provide/inject children cleanly in Node', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const props = reactive<ChartProps>({
      width: 400,
      height: 200,
      resolution: 1,
      showLegend: true,
      ariaLabel: 'SSR Chart'
    })

    const Host = defineComponent({
      setup() {
        const design = new ChartDesign<ChartComponents, ChartExpose, ChartClasses, ChartProps>(
          'd1.chart',
          props,
          {
            components: {
              chartGrid: SsrChartGrid,
              chartSeriesLine: SsrChartSeriesLine,
              chartLegend: SsrChartLegend
            },
            classes: computed<ConstrClasses>(() => ({ main: { 'd1-chart': true } }))
          }
        )
        return design.render()
      }
    })

    const html = await renderToString(createSSRApp({
      render: () => h(Host, null, {
        default: () => [
          h(SsrChartSeriesLine, {
            name: 'ssr-series',
            label: 'SSR Series',
            data: [{ x: 1, y: 20 }, { x: 2, y: 80 }]
          })
        ]
      })
    }))

    expect(html).toContain('role="figure"')
    expect(html).toContain('aria-label="SSR Chart"')
    expect(html).toContain('d1-chartGrid')
    expect(html).toContain('d1-chartSeriesLine')
    expect(html).toContain('SSR Series')
  })

  it('defers chart body and series rendering during SSR when clientOnly is true', async () => {
    const props = reactive<ChartProps>({
      width: 400,
      height: 200,
      clientOnly: true,
      ariaLabel: 'Client Only Chart',
      data: [{ x: 1, y: 20 }, { x: 2, y: 80 }]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartDesign<ChartComponents, ChartExpose, ChartClasses, ChartProps>(
          'd1.chart',
          props,
          {
            components: {
              chartGrid: SsrChartGrid,
              chartSeriesLine: SsrChartSeriesLine,
              chartLegend: SsrChartLegend
            },
            classes: computed<ConstrClasses>(() => ({ main: { 'd1-chart': true } }))
          }
        )
        return design.render()
      }
    })))

    expect(html).toContain('role="figure"')
    expect(html).toContain('aria-label="Client Only Chart"')
    expect(html).not.toContain('d1-chart__body')
    expect(html).not.toContain('d1-chartGrid')
    expect(html).not.toContain('d1-chartSeriesLine')
  })
})
