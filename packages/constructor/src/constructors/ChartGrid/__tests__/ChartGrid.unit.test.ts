// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import type { ChartContext } from '../../../types/chartTypes'
import { ChartGrid } from '../ChartGrid'
import type { ChartGridProps } from '../props'

function createChartContextStub(overrides: Partial<ChartContext> = {}): ChartContext {
  return {
    getDirection: () => 'x',
    getGridVisibility: () => 'y',
    isBaseline: () => false,
    getGridLineStyle: () => 'dashed',
    isDisabled: () => false,
    isStacked: () => false,
    isShowTooltip: () => true,
    isCompact: () => false,
    getResolution: () => 2,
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
    getTickListX: () => [{ label: '0', value: '0%', position: 0 }],
    getTickListY: () => [{ label: '50', value: '50%', position: 50 }],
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
    requestOverlapUpdate: () => undefined,
    ...overrides
  }
}

describe('ChartGrid (Unit)', () => {
  it('computes auto tick and custom grid lines safely including numeric zero', () => {
    const scope = effectScope()
    const props = reactive<ChartGridProps>({
      width: 400,
      height: 200,
      resolution: 2,
      tickCountX: 3,
      tickCountY: 3,
      minX: 0,
      maxX: 10,
      minY: 0,
      maxY: 100,
      lineStyle: 'dashed',
      showBaseline: false,
      gridLines: [
        { name: 'zero', x: 0, y: 0 },
        { name: 'hidden', x: 5, line: false }
      ]
    })

    scope.run(() => {
      const logic = new ChartGrid(props, ref<HTMLDivElement>(), new DesignName('d1.chartGrid'))
      const lines = logic.i('lines')

      expect(lines.strokeWidth).toBe(0.5)
      expect(lines.linesX.value.map(line => line.key)).toEqual([
        'tick-x-0%',
        'tick-x-50%',
        'tick-x-100%',
        'custom-x-zero'
      ])
      expect(lines.linesY.value.map(line => line.key)).toEqual([
        'tick-y-100%',
        'tick-y-50%',
        'tick-y-0%',
        'custom-y-zero'
      ])
      expect(logic.classes['d1-chartGrid--lineStyle--dashed']).toBe(true)
      expect(logic.classes['d1-chartGrid--showBaseline']).toBe(false)
      expect(logic.aria['aria-hidden']).toBe('true')

      props.lineStyle = 'dotted'
      expect(logic.classes['d1-chartGrid--lineStyle--dotted']).toBe(true)

      props.lineStyle = undefined
      expect(logic.classes['d1-chartGrid--lineStyle--solid']).toBe(true)
    })

    scope.stop()
  })

  it('filters lines by gridVisibility prop', () => {
    const scope = effectScope()
    const props = reactive<ChartGridProps>({
      tickCountX: 3,
      tickCountY: 3,
      gridVisibility: 'x'
    })

    scope.run(() => {
      const logic = new ChartGrid(props, ref<HTMLDivElement>(), new DesignName('d1.chartGrid'))
      const lines = logic.i('lines')

      expect(lines.isShowX()).toBe(true)
      expect(lines.isShowY()).toBe(false)
      expect(lines.linesY.value).toEqual([])

      props.gridVisibility = 'none'
      expect(lines.items.value).toEqual([])
    })

    scope.stop()
  })

  it('inherits injected context values and applies explicit prop overrides', () => {
    const scope = effectScope()
    const props = reactive<ChartGridProps>({})
    const contextStub = createChartContextStub()

    scope.run(() => {
      const logic = new ChartGrid(
        props,
        ref<HTMLDivElement>(),
        new DesignName('d1.chartGrid'),
        undefined,
        undefined,
        undefined,
        {
          context: class extends ChartContextInclude {
            constructor(propsGetter: () => Readonly<ChartGridProps>) {
              super(propsGetter, { contextOverride: contextStub })
            }
          }
        }
      )

      const lines = logic.i('lines')

      expect(logic.classes['d1-chartGrid--lineStyle--dashed']).toBe(true)
      expect(logic.classes['d1-chartGrid--showBaseline']).toBe(false)
      expect(lines.isShowX()).toBe(false)
      expect(lines.isShowY()).toBe(true)
      expect(lines.items.value).toHaveLength(1)

      props.lineStyle = 'dotted'
      props.showBaseline = true
      props.gridVisibility = 'all'

      expect(logic.classes['d1-chartGrid--lineStyle--dotted']).toBe(true)
      expect(logic.classes['d1-chartGrid--showBaseline']).toBe(true)
      expect(lines.items.value).toHaveLength(2)
    })

    scope.stop()
  })
})
