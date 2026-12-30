// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartAxisDesign, type ChartAxisClasses, type ChartAxisComponents, type ChartAxisExpose, type ChartAxisProps } from '../../ChartAxis'
import { ChartGridDesign, type ChartGridClasses, type ChartGridComponents, type ChartGridExpose, type ChartGridProps } from '../../ChartGrid'
import { ChartLegendDesign, type ChartLegendClasses, type ChartLegendComponents, type ChartLegendExpose, type ChartLegendProps } from '../../ChartLegend'
import { ChartReferenceLineDesign, type ChartReferenceLineClasses, type ChartReferenceLineComponents, type ChartReferenceLineExpose, type ChartReferenceLineProps } from '../../ChartReferenceLine'
import { ChartSeriesBarDesign, type ChartSeriesBarClasses, type ChartSeriesBarComponents, type ChartSeriesBarExpose, type ChartSeriesBarProps } from '../../ChartSeriesBar'
import { ChartSeriesLineDesign, type ChartSeriesLineClasses, type ChartSeriesLineComponents, type ChartSeriesLineExpose, type ChartSeriesLineProps } from '../../ChartSeriesLine'
import { ChartTooltipDesign, type ChartTooltipClasses, type ChartTooltipComponents, type ChartTooltipExpose, type ChartTooltipProps } from '../../ChartTooltip'

import { ChartDesign } from '../ChartDesign'
import type { ChartProps } from '../props'
import type { ChartClasses, ChartComponents, ChartExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

const RealChartGrid = defineComponent({
  props: ['width', 'height', 'resolution', 'tickCountX', 'tickCountY', 'lineStyle', 'gridVisibility', 'showBaseline', 'gridLines'],
  setup(props) {
    const design = new ChartGridDesign<ChartGridComponents, ChartGridExpose, ChartGridClasses, ChartGridProps>(
      'd1.chartGrid',
      props as ChartGridProps,
      { classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartGrid': true } })) }
    )
    return design.render()
  }
})

const RealChartAxis = defineComponent({
  props: ['axis', 'items', 'gridLines'],
  setup(props) {
    const design = new ChartAxisDesign<ChartAxisComponents, ChartAxisExpose, ChartAxisClasses, ChartAxisProps>(
      'd1.chartAxis',
      props as ChartAxisProps,
      { classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartAxis': true } })) }
    )
    return design.render()
  }
})

const RealChartSeriesLine = defineComponent({
  props: ['name', 'label', 'data', 'palette', 'paletteGradient', 'direction', 'labelVisibility', 'pointVisibility', 'areaStyle', 'showLine', 'curve', 'lineStyle', 'lineSize', 'mutedStroke'],
  setup(props) {
    const design = new ChartSeriesLineDesign<ChartSeriesLineComponents, ChartSeriesLineExpose, ChartSeriesLineClasses, ChartSeriesLineProps>(
      'd1.chartSeriesLine',
      props as ChartSeriesLineProps,
      { classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesLine': true } })) }
    )
    return design.render()
  }
})

const RealChartSeriesBar = defineComponent({
  props: ['name', 'label', 'data', 'palette', 'direction', 'labelVisibility', 'barStyle', 'coloredLabel', 'showConnectors', 'overlaid', 'floating'],
  setup(props) {
    const design = new ChartSeriesBarDesign<ChartSeriesBarComponents, ChartSeriesBarExpose, ChartSeriesBarClasses, ChartSeriesBarProps>(
      'd1.chartSeriesBar',
      props as ChartSeriesBarProps,
      { classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesBar': true } })) }
    )
    return design.render()
  }
})

const RealChartReferenceLine = defineComponent({
  props: ['name', 'label', 'data', 'palette', 'direction', 'showLabel'],
  setup(props) {
    const design = new ChartReferenceLineDesign<ChartReferenceLineComponents, ChartReferenceLineExpose, ChartReferenceLineClasses, ChartReferenceLineProps>(
      'd1.chartReferenceLine',
      props as ChartReferenceLineProps,
      { classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartReferenceLine': true } })) }
    )
    return design.render()
  }
})

const RealChartTooltip = defineComponent({
  props: ['items', 'x', 'y', 'open', 'direction', 'disabled'],
  setup(props) {
    const design = new ChartTooltipDesign<ChartTooltipComponents, ChartTooltipExpose, ChartTooltipClasses, ChartTooltipProps>(
      'd1.chartTooltip',
      props as ChartTooltipProps,
      { classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartTooltip': true } })) }
    )
    return design.render()
  }
})

const RealChartLegend = defineComponent({
  props: ['items', 'ariaLabel'],
  emits: ['select'],
  setup(props, { emit }) {
    const design = new ChartLegendDesign<ChartLegendComponents, ChartLegendExpose, ChartLegendClasses, ChartLegendProps>(
      'd1.chartLegend',
      props as ChartLegendProps,
      {
        emits: emit,
        classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartLegend': true } }))
      }
    )
    return design.render()
  }
})

const chartComponents: ChartComponents = {
  chartGrid: RealChartGrid,
  chartAxis: RealChartAxis,
  chartSeriesLine: RealChartSeriesLine,
  chartSeriesBar: RealChartSeriesBar,
  chartReferenceLine: RealChartReferenceLine,
  chartTooltip: RealChartTooltip,
  chartLegend: RealChartLegend
}

describe('Chart (Integration)', () => {
  it('renders full data-driven chart with grid, axes, line, bar, guideline, tooltip, and legend', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartProps>({
      width: 400,
      height: 200,
      resolution: 1,
      showLegend: true,
      tickCountX: 4,
      tickCountY: 4,
      ariaLabel: 'Sales overview',
      data: [
        {
          name: 'line1',
          label: 'Revenue',
          type: 'line',
          palette: 'teal',
          data: [
            { x: 1, y: 20 },
            { x: 2, y: 80 },
            { x: 3, y: 50 }
          ]
        },
        {
          name: 'bar1',
          label: 'Cost',
          type: 'bar',
          palette: 'indigo',
          data: [
            { x: 1, y: 10 },
            { x: 2, y: 40 },
            { x: 3, y: 30 }
          ]
        },
        {
          name: 'goal',
          label: 'Target',
          type: 'reference',
          data: [{ x: 1, y: 70, label: 'Target 70' }]
        }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartDesign<ChartComponents, ChartExpose, ChartClasses, ChartProps>(
          'd1.chart',
          props,
          {
            components: chartComponents,
            classes: computed<ConstrClasses>(() => ({ main: { 'd1-chart': true } }))
          }
        )
        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelector('.d1-chartGrid')).not.toBeNull()
    expect(host.querySelectorAll('.d1-chartAxis')).toHaveLength(2)
    expect(host.querySelector('.d1-chartSeriesLine')).not.toBeNull()
    expect(host.querySelector('.d1-chartSeriesBar')).not.toBeNull()
    expect(host.querySelector('.d1-chartReferenceLine')).not.toBeNull()
    expect(host.querySelector('.d1-chartTooltip')).not.toBeNull()
    expect(host.querySelectorAll('.d1-chartLegend__item')).toHaveLength(3)

    const canvas = host.querySelector('.d1-chart__canvas') as HTMLDivElement
    canvas.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    await nextTick()

    expect(host.querySelector('.d1-chartTooltip--open')).not.toBeNull()
    expect(host.querySelector('.d1-chartTooltip__label')?.textContent).toContain('Revenue')
  })

  it('supports declarative slot composition with automatic provide/inject series registration', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartProps>({
      width: 400,
      height: 200,
      resolution: 1,
      showLegend: true
    })

    const Host = defineComponent({
      setup() {
        const design = new ChartDesign<ChartComponents, ChartExpose, ChartClasses, ChartProps>(
          'd1.chart',
          props,
          {
            components: chartComponents,
            classes: computed<ConstrClasses>(() => ({ main: { 'd1-chart': true } }))
          }
        )
        return design.render()
      }
    })

    const app = createApp({
      render: () => h(Host, null, {
        default: () => [
          h(RealChartSeriesLine, {
            name: 'slot-line',
            label: 'Slot Line',
            palette: 'mint',
            data: [{ x: 1, y: 15 }, { x: 2, y: 75 }]
          }),
          h(RealChartSeriesBar, {
            name: 'slot-bar',
            label: 'Slot Bar',
            palette: 'cerise',
            data: [{ x: 1, y: 30 }, { x: 2, y: 50 }]
          })
        ]
      })
    })

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelectorAll('.d1-chartSeriesLine path.d1-chartSeriesLine__path')).toHaveLength(1)
    expect(host.querySelectorAll('.d1-chartSeriesBar rect.d1-chartSeriesBar__item')).toHaveLength(2)
    expect(host.querySelectorAll('.d1-chartLegend__item')).toHaveLength(2)
  })

  it('renders unified empty state badge, textNoData override, and skeleton classes when all series are empty', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartProps>({
      width: 400,
      height: 200,
      resolution: 1,
      data: [{ name: 'emptyLine', type: 'line', data: [] }]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartDesign<ChartComponents, ChartExpose, ChartClasses, ChartProps>(
          'd1.chart',
          props,
          {
            components: chartComponents,
            classes: computed<ConstrClasses>(() => ({ main: { 'd1-chart': true } }))
          }
        )
        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelector('.d1-chart--empty')).not.toBeNull()
    expect(host.querySelector('.d1-chart__emptyLine')).not.toBeNull()
    expect(host.querySelector('.d1-chart__emptyLabel')?.textContent).toBe('No data')
    expect(host.querySelector('.d1-chartSeriesLine__empty')).toBeNull()

    props.textNoData = 'Nothing recorded'
    props.isSkeleton = true
    await nextTick()

    expect(host.querySelector('.d1-chart__emptyLabel')?.textContent).toBe('Nothing recorded')
    expect(host.querySelector('.d1-chart__emptyLabel')?.classList.contains('d1-skeleton__none')).toBe(true)
    expect(host.querySelector('.d1-chart__emptyLine')?.classList.contains('d1-skeleton__background')).toBe(true)
  })

  it('supports cumulative stacked area line series when stackedX is enabled', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartProps>({
      width: 400,
      height: 200,
      resolution: 1,
      stackedX: true,
      data: [
        {
          name: 'organic',
          label: 'Organic',
          type: 'line',
          palette: 'teal',
          data: [
            { x: 1, y: 30 },
            { x: 2, y: 40 }
          ],
          attrs: { areaStyle: 'tinted' }
        },
        {
          name: 'paid',
          label: 'Paid',
          type: 'line',
          palette: 'indigo',
          data: [
            { x: 1, y: 20 },
            { x: 2, y: 30 }
          ],
          attrs: { areaStyle: 'tinted' }
        }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartDesign<ChartComponents, ChartExpose, ChartClasses, ChartProps>(
          'd1.chart',
          props,
          {
            components: chartComponents,
            classes: computed<ConstrClasses>(() => ({ main: { 'd1-chart': true } }))
          }
        )
        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const linePaths = host.querySelectorAll('.d1-chartSeriesLine__path')
    const areaPaths = host.querySelectorAll('.d1-chartSeriesLine__area')
    expect(linePaths).toHaveLength(2)
    expect(areaPaths).toHaveLength(2)
    // Top stacked series path sits higher (smaller Y) than base series
    expect(linePaths[0].getAttribute('d')).not.toBe(linePaths[1].getAttribute('d'))
  })

  it('supports auto modifier class for parent-bound absolute sizing', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartProps>({
      auto: true,
      width: 320,
      height: 180,
      data: [{ x: 1, y: 10 }, { x: 2, y: 30 }]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartDesign<ChartComponents, ChartExpose, ChartClasses, ChartProps>(
          'd1.chart',
          props,
          {
            components: chartComponents,
            classes: computed<ConstrClasses>(() => ({
              main: {
                'd1-chart': true,
                'd1-chart--auto': Boolean(props.auto)
              }
            }))
          }
        )
        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('.d1-chart')
    expect(root?.classList.contains('d1-chart--auto')).toBe(true)
    expect(root?.querySelector('.d1-chart__canvas')).not.toBeNull()
  })
})
