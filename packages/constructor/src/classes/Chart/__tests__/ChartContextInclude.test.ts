import { describe, expect, it, vi } from 'vitest'
import { effectScope, reactive } from 'vue'

import { ChartContextInclude } from '../ChartContextInclude'
import type { ChartContext } from '../../../types/chartTypes'

function createMockContext(overrides: Partial<ChartContext> = {}): ChartContext {
  return {
    getDirection: () => 'x',
    getGridVisibility: () => 'all',
    isBaseline: () => true,
    getGridLineStyle: () => 'solid',
    isDisabled: () => false,
    isStacked: () => false,
    isShowTooltip: () => true,
    isCompact: () => false,
    getResolution: () => 2,
    getWidth: () => 200,
    getHeight: () => 100,
    getViewBox: () => '0 0 200 100',
    getPaddingX: () => 4,
    getPaddingY: () => 4,
    getPaddingTop: () => 4,
    getPaddingSizeX: () => '8%',
    getPaddingSizeY: () => '4%',
    getMinX: () => 0,
    getMaxX: () => 10,
    getMinY: () => 0,
    getMaxY: () => 100,
    getMinByAxis: () => 0,
    getMaxByAxis: () => 100,
    getGridLines: () => undefined,
    getTickListX: () => [],
    getTickListY: () => [],
    getTickRounding: () => 0.1,
    getPointVisibility: () => 'all',
    getLabelVisibility: () => 'all',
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
    registerSeries: vi.fn(),
    unregisterSeries: vi.fn(),
    activateFocusByElement: vi.fn(),
    requestOverlapUpdate: vi.fn(),
    ...overrides
  }
}

describe('ChartContextInclude', () => {
  it('enforces explicit prop > injected context > default fallback precedence', () => {
    const scope = effectScope()
    const props = reactive<{
      direction?: 'x' | 'y'
      lineStyle?: 'solid' | 'dashed' | 'dotted'
      maxY?: number
      width?: number
      tickRounding?: number
    }>({
      direction: undefined,
      lineStyle: undefined,
      maxY: undefined,
      width: undefined,
      tickRounding: undefined
    })

    const injected = createMockContext({
      getDirection: () => 'y',
      getGridLineStyle: () => 'dashed',
      getMaxY: () => 500,
      getWidth: () => 300,
      getTickRounding: () => 0.5
    })

    scope.run(() => {
      const resolver = new ChartContextInclude(() => props, { contextOverride: injected })

      expect(resolver.hasContext()).toBe(true)
      expect(resolver.getDirection()).toBe('y')
      expect(resolver.getGridLineStyle()).toBe('dashed')
      expect(resolver.getMaxY()).toBe(500)
      expect(resolver.getWidth()).toBe(300)
      expect(resolver.getTickRounding()).toBe(0.5)

      props.direction = 'x'
      props.lineStyle = 'dotted'
      props.maxY = 200
      props.width = 400
      props.tickRounding = 0

      expect(resolver.getDirection()).toBe('x')
      expect(resolver.getGridLineStyle()).toBe('dotted')
      expect(resolver.getMaxY()).toBe(200)
      expect(resolver.getWidth()).toBe(200)
      expect(resolver.getTickRounding()).toBe(0)

      props.tickRounding = 1
      expect(resolver.getTickRounding()).toBe(1)

      props.tickRounding = -2
      expect(resolver.getTickRounding()).toBe(0.1)
    })

    scope.stop()
  })

  it('registers series and automatically unregisters on scope disposal', () => {
    const registerSeries = vi.fn()
    const unregisterSeries = vi.fn()
    const injected = createMockContext({ registerSeries, unregisterSeries })
    const scope = effectScope()

    scope.run(() => {
      const resolver = new ChartContextInclude(() => ({}), { contextOverride: injected })

      resolver.registerSeries({
        name: 'sales',
        data: [{ x: 1, y: 10 }],
        type: 'line'
      })

      expect(registerSeries).toHaveBeenCalledTimes(1)
      expect(unregisterSeries).not.toHaveBeenCalled()
    })

    scope.stop()
    expect(unregisterSeries).toHaveBeenCalledWith('sales')
  })

  it('creates design-agnostic palette class maps', () => {
    expect(ChartContextInclude.getPaletteClasses('d1', undefined)).toEqual({})
    expect(ChartContextInclude.getPaletteClasses('d1', 'teal')).toEqual({
      'd1-palette': true,
      'd1-palette--teal': true
    })
  })

  it('unregisters only once on scope disposal after repeated register/unregister cycles', () => {
    const registerSeries = vi.fn()
    const unregisterSeries = vi.fn()
    const injected = createMockContext({ registerSeries, unregisterSeries })
    const scope = effectScope()

    scope.run(() => {
      const resolver = new ChartContextInclude(() => ({}), { contextOverride: injected })

      resolver.registerSeries({ name: 'alpha', data: [{ x: 1, y: 1 }], type: 'line' })
      resolver.unregisterSeries()
      resolver.registerSeries({ name: 'beta', data: [{ x: 1, y: 2 }], type: 'line' })

      expect(unregisterSeries).toHaveBeenCalledTimes(1)
      expect(unregisterSeries).toHaveBeenCalledWith('alpha')
    })

    scope.stop()
    expect(unregisterSeries).toHaveBeenCalledTimes(2)
    expect(unregisterSeries).toHaveBeenLastCalledWith('beta')
  })
})
