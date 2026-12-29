// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, provide, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { CHART_CONTEXT_KEY, type ChartContext } from '../../../types/chartTypes'
import { ChartGridDesign } from '../ChartGridDesign'
import { defaultsChartGrid, type ChartGridProps } from '../props'
import type { ChartGridClasses, ChartGridComponents, ChartGridExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartGrid (Integration)', () => {
  it('renders standalone SVG grid lines and updates reactively', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartGridProps>({
      width: 200,
      height: 100,
      resolution: 1,
      tickCountX: 3,
      tickCountY: 2,
      lineStyle: 'solid',
      showBaseline: true
    })

    const app = createApp(defineComponent({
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
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('.d1-chartGrid') as HTMLDivElement
    const svg = host.querySelector('.d1-chartGrid__svg') as SVGSVGElement

    expect(root).not.toBeNull()
    expect(root.getAttribute('aria-hidden')).toBe('true')
    expect(root.classList.contains('d1-chartGrid--showBaseline')).toBe(true)
    expect(root.classList.contains('d1-chartGrid--lineStyle--solid')).toBe(true)
    expect(svg.getAttribute('viewBox')).toBe('0 0 200 100')
    expect(host.querySelectorAll('line')).toHaveLength(4)
    expect(host.querySelector('line[y1="100%"]')).toBeNull()

    props.lineStyle = 'dashed'
    props.gridVisibility = 'y'
    await nextTick()

    expect(root.classList.contains('d1-chartGrid--lineStyle--dashed')).toBe(true)
    expect(host.querySelectorAll('line')).toHaveLength(1)

    props.showBaseline = false
    await nextTick()

    expect(root.classList.contains('d1-chartGrid--showBaseline')).toBe(false)
    expect(host.querySelectorAll('line')).toHaveLength(2)
    expect(host.querySelector('line[y1="100%"]')).not.toBeNull()

    props.lineStyle = 'dotted'
    props.gridVisibility = 'none'
    await nextTick()

    expect(root.classList.contains('d1-chartGrid--lineStyle--dotted')).toBe(true)
    expect(root.classList.contains('d1-chartGrid--showBaseline')).toBe(false)
    expect(host.querySelectorAll('line')).toHaveLength(0)
  })

  it('inherits ancestor ChartContext via provide/inject and supports explicit overrides', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const childProps = reactive<ChartGridProps>({})

    const mockContext: ChartContext = {
      getDirection: () => 'x',
      getGridVisibility: () => 'x',
      isBaseline: () => false,
      getGridLineStyle: () => 'dashed',
      isDisabled: () => false,
      isStacked: () => false,
      isShowTooltip: () => true,
      isCompact: () => false,
      getResolution: () => 2,
      getWidth: () => 300,
      getHeight: () => 150,
      getViewBox: () => '0 0 300 150',
      getPaddingX: () => 0,
      getPaddingY: () => 0,
      getPaddingTop: () => 0,
      getPaddingSizeX: () => '0%',
      getPaddingSizeY: () => '0%',
      getMinX: () => 0,
      getMaxX: () => 100,
      getMinY: () => 0,
      getMaxY: () => 100,
      getMinByAxis: () => 0,
      getMaxByAxis: () => 100,
      getGridLines: () => undefined,
      getTickListX: () => [
        { label: '0', value: '0%', position: 0 },
        { label: '100', value: '100%', position: 100 }
      ],
      getTickListY: () => [{ label: '0', value: '100%', position: 100 }],
      getTickRounding: () => 0.1,
      getPointVisibility: () => undefined,
      getLabelVisibility: () => undefined,
      getDenseThreshold: () => 12,
      getSeriesList: () => [],
      getLegendItems: () => [],
      getSeriesByName: () => [],
      getSeriesByType: () => [],
      getPeerPointsAtAxis: () => [],
      getSeriesPosition: () => 0,
      getSeriesPositionByType: () => 0,
      getFocus: () => undefined,
      getFocusIndex: () => undefined,
      getTooltipPosition: () => undefined,
      getTooltipItems: () => [],
      toCoordinates: () => [],
      toCoordinateItem: item => ({
        ...item,
        isNull: false,
        isMinMax: false,
        isNegative: false,
        indexByAxis: 0,
        pointX: 0,
        pointY: 0,
        pointByAxis: 0,
        pointMinX: 0,
        pointMinY: 0,
        pointMinByAxis: 0,
        valueX: 0,
        valueY: 0,
        valueByAxis: 0,
        valueMinX: 0,
        valueMinY: 0,
        valueMinByAxis: 0,
        percentX: '0%',
        percentY: '0%',
        percentMinX: '0%',
        percentMinY: '0%',
        percentNumberX: 0,
        percentNumberY: 0,
        percentNumberMinX: 0,
        percentNumberMinY: 0,
        percentNumberByAxis: 0,
        percentNumberMinByAxis: 0,
        labelX: '0',
        labelY: '0',
        labelByAxis: '0'
      }),
      registerSeries: () => undefined,
      unregisterSeries: () => undefined,
      activateFocusByElement: () => undefined,
      requestOverlapUpdate: () => undefined
    }

    const Child = defineComponent({
      setup() {
        const design = new ChartGridDesign<
          ChartGridComponents,
          ChartGridExpose,
          ChartGridClasses,
          ChartGridProps
        >('d1.chartGrid', childProps, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartGrid': true } }))
        })

        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        provide(CHART_CONTEXT_KEY, mockContext)
        return () => h(Child)
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('.d1-chartGrid') as HTMLDivElement

    expect(root.classList.contains('d1-chartGrid--lineStyle--dashed')).toBe(true)
    expect(root.classList.contains('d1-chartGrid--showBaseline')).toBe(false)
    expect(host.querySelectorAll('line')).toHaveLength(2)

    childProps.lineStyle = 'dotted'
    childProps.showBaseline = true
    childProps.gridVisibility = 'all'
    await nextTick()

    expect(root.classList.contains('d1-chartGrid--lineStyle--dotted')).toBe(true)
    expect(root.classList.contains('d1-chartGrid--showBaseline')).toBe(true)
    expect(host.querySelectorAll('line')).toHaveLength(2)
    expect(host.querySelector('line[y1="100%"]')).toBeNull()
  })

  it('inherits lineStyle from ChartContext when using defaultsChartGrid and defaults to solid standalone', async () => {
    const contextHost = document.createElement('div')
    const standaloneHost = document.createElement('div')
    document.body.appendChild(contextHost)
    document.body.appendChild(standaloneHost)
    cleanups.push(() => contextHost.remove(), () => standaloneHost.remove())

    const mockContext: ChartContext = {
      getDirection: () => 'x',
      getGridVisibility: () => 'all',
      isBaseline: () => true,
      getGridLineStyle: () => 'dashed',
      isDisabled: () => false,
      isStacked: () => false,
      isShowTooltip: () => true,
      isCompact: () => false,
      getResolution: () => 1,
      getWidth: () => 200,
      getHeight: () => 100,
      getViewBox: () => '0 0 200 100',
      getPaddingX: () => 0,
      getPaddingY: () => 0,
      getPaddingTop: () => 0,
      getPaddingSizeX: () => '0%',
      getPaddingSizeY: () => '0%',
      getMinX: () => 0,
      getMaxX: () => 100,
      getMinY: () => 0,
      getMaxY: () => 100,
      getMinByAxis: () => 0,
      getMaxByAxis: () => 100,
      getGridLines: () => undefined,
      getTickListX: () => [],
      getTickListY: () => [],
      getTickRounding: () => 0.1,
      getPointVisibility: () => undefined,
      getLabelVisibility: () => undefined,
      getDenseThreshold: () => 12,
      getSeriesList: () => [],
      getLegendItems: () => [],
      getSeriesByName: () => [],
      getSeriesByType: () => [],
      getPeerPointsAtAxis: () => [],
      getSeriesPosition: () => 0,
      getSeriesPositionByType: () => 0,
      getFocus: () => undefined,
      getFocusIndex: () => undefined,
      getTooltipPosition: () => undefined,
      getTooltipItems: () => [],
      toCoordinates: () => [],
      toCoordinateItem: item => ({
        ...item,
        isNull: false,
        isMinMax: false,
        isNegative: false,
        indexByAxis: 0,
        pointX: 0,
        pointY: 0,
        pointByAxis: 0,
        pointMinX: 0,
        pointMinY: 0,
        pointMinByAxis: 0,
        valueX: 0,
        valueY: 0,
        valueByAxis: 0,
        valueMinX: 0,
        valueMinY: 0,
        valueMinByAxis: 0,
        percentX: '0%',
        percentY: '0%',
        percentMinX: '0%',
        percentMinY: '0%',
        percentNumberX: 0,
        percentNumberY: 0,
        percentNumberMinX: 0,
        percentNumberMinY: 0,
        percentNumberByAxis: 0,
        percentNumberMinByAxis: 0,
        labelX: '0',
        labelY: '0',
        labelByAxis: '0'
      }),
      registerSeries: () => undefined,
      unregisterSeries: () => undefined,
      activateFocusByElement: () => undefined,
      requestOverlapUpdate: () => undefined
    }

    const Child = defineComponent({
      setup() {
        const props = reactive<ChartGridProps>({ ...defaultsChartGrid })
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
    })

    const contextApp = createApp(defineComponent({
      setup() {
        provide(CHART_CONTEXT_KEY, mockContext)
        return () => h(Child)
      }
    }))
    const standaloneApp = createApp(Child)

    contextApp.mount(contextHost)
    standaloneApp.mount(standaloneHost)
    cleanups.push(() => contextApp.unmount(), () => standaloneApp.unmount())
    await nextTick()

    expect(contextHost.querySelector('.d1-chartGrid')?.classList.contains('d1-chartGrid--lineStyle--dashed')).toBe(true)
    expect(standaloneHost.querySelector('.d1-chartGrid')?.classList.contains('d1-chartGrid--lineStyle--solid')).toBe(true)
  })
})
