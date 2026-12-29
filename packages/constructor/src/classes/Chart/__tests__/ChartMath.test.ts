import { describe, expect, it } from 'vitest'

import { ChartMath } from '../ChartMath'
import type { ChartGridLineList, ChartSeriesList } from '../../../types/chartTypes'

describe('ChartMath', () => {
  it('rounds positive, negative, zero, fractional, and non-finite steps safely', () => {
    expect(ChartMath.getRoundStep(0)).toBe(0)
    expect(ChartMath.getRoundStep(Number.NaN)).toBe(0)
    expect(ChartMath.getRoundStep(Number.POSITIVE_INFINITY)).toBe(0)
    expect(ChartMath.getRoundStep(123, false)).toBe(130)
    expect(ChartMath.getRoundStep(123, true)).toBe(120)
    expect(ChartMath.getRoundStep(-123, true)).toBe(-130)
    expect(ChartMath.getRoundStep(-123, false)).toBe(-120)
    expect(ChartMath.getRoundStep(0.24, false)).toBe(0.24)
    expect(ChartMath.getRoundStep(0.243, false)).toBe(0.25)
    expect(ChartMath.getRoundValue(100, 4)).toBe(25)
    expect(ChartMath.getRoundValue(100, 0)).toBe(0)
  })

  it('normalizes scalars, ranges, and empty values with getMinMax', () => {
    expect(ChartMath.getMinMax(undefined)).toEqual({ isMinMax: false, min: 0, max: 0 })
    expect(ChartMath.getMinMax(42)).toEqual({ isMinMax: false, min: 42, max: 42 })
    expect(ChartMath.getMinMax([10, 10])).toEqual({ isMinMax: false, min: 10, max: 10 })
    expect(ChartMath.getMinMax([-5, 15])).toEqual({ isMinMax: true, min: -5, max: 15 })
  })

  it('handles zero coordinates in gridLine filters without falsy-zero bugs', () => {
    const gridLines: ChartGridLineList = [
      { name: 'zero', x: 0, y: 0 },
      { name: 'hidden', x: 5, y: 5, line: false },
      { name: 'normal', x: 10, y: 20 }
    ]

    expect(ChartMath.getGridLinesX(gridLines).map(item => item.name)).toEqual(['zero', 'normal'])
    expect(ChartMath.getGridLinesX(gridLines, true).map(item => item.name)).toEqual(['zero', 'hidden', 'normal'])
    expect(ChartMath.getGridLinesY(gridLines).map(item => item.name)).toEqual(['zero', 'normal'])
  })

  it('computes min, max, and cumulative sum across scalar and range series safely', () => {
    const seriesList: ChartSeriesList = [
      {
        name: 'first',
        data: [
          { x: 1, y: [10, 30] },
          { x: 2, y: 50 }
        ]
      },
      {
        name: 'second',
        data: [
          { x: 1, y: 20 },
          { x: 2, y: -10 }
        ]
      }
    ]

    expect(ChartMath.getMinValueBySeries('x', seriesList)).toBe(1)
    expect(ChartMath.getMaxValueBySeries('x', seriesList)).toBe(2)
    expect(ChartMath.getMinValueBySeries('y', seriesList)).toBe(-10)
    expect(ChartMath.getMaxValueBySeries('y', seriesList)).toBe(50)
    expect(ChartMath.getSumMaxValueBySeries('x', 'y', seriesList)).toBe(50)
    expect(ChartMath.getMinValueBySeries('y', [])).toBeUndefined()
    expect(ChartMath.getMaxValueBySeries('y', [])).toBeUndefined()
    expect(ChartMath.getSumMaxValueBySeries('x', 'y', [])).toBeUndefined()
  })

  it('normalizes raw point arrays and series arrays uniformly', () => {
    const points = [{ x: 1, y: 10 }, { x: 2, y: 20 }]
    const normalizedPoints = ChartMath.normalizeSeriesList(points, 'bar')

    expect(normalizedPoints).toHaveLength(1)
    expect(normalizedPoints[0].name).toBe('main')
    expect(normalizedPoints[0].type).toBe('bar')
    expect(normalizedPoints[0].data).toEqual(points)

    const series: ChartSeriesList = [{ name: 'revenue', data: points }]
    expect(ChartMath.normalizeSeriesList(series)).toEqual(series)
    expect(ChartMath.normalizeSeriesList([])).toEqual([])
  })

  it('computes smooth horizontal Bezier control points and sanitizes resolution', () => {
    const result = ChartMath.getControlPoints({ x: 100, y: 20 }, { x: 20, y: 80 })

    expect(result).toEqual({
      pointFirst: { x: 60, y: 80 },
      pointSecond: { x: 60, y: 20 }
    })

    expect(ChartMath.sanitizeResolution(0, 2)).toBe(2)
    expect(ChartMath.sanitizeResolution(-3, 2)).toBe(2)
    expect(ChartMath.sanitizeResolution(3, 1)).toBe(3)
    expect(ChartMath.getPaddingFactor(10)).toBeCloseTo(0.8)
  })

  it('handles large data arrays without call stack overflow and aggregates Map keys safely', () => {
    const largeData = Array.from({ length: 120000 }, (_, index) => ({
      x: index,
      y: index % 2 === 0 ? index : -index
    }))

    expect(ChartMath.getMaxValueByList('y', largeData)).toBe(119998)
    expect(ChartMath.getMinValueByList('y', largeData)).toBe(-119999)

    const seriesList: ChartSeriesList = [
      { name: 'first', data: [{ x: 0, y: 15 }, { x: 1, y: 20 }] },
      { name: 'second', data: [{ x: 0, y: 25 }, { x: 1, y: 5 }] }
    ]

    expect(ChartMath.getSumMaxValueBySeries('x', 'y', seriesList)).toBe(40)
  })

  it('evaluates visibility modes with isIndexVisible and deduplicates keys with getUniqueKey', () => {
    expect(ChartMath.isIndexVisible(0, 0, 'all')).toBe(false)
    expect(ChartMath.isIndexVisible(-1, 3, 'all')).toBe(false)
    expect(ChartMath.isIndexVisible(3, 3, 'all')).toBe(false)
    expect(ChartMath.isIndexVisible(1, 3, 'all')).toBe(true)
    expect(ChartMath.isIndexVisible(0, 3, 'edge')).toBe(true)
    expect(ChartMath.isIndexVisible(1, 3, 'edge')).toBe(false)
    expect(ChartMath.isIndexVisible(2, 3, 'edge')).toBe(true)
    expect(ChartMath.isIndexVisible(0, 3, 'start')).toBe(true)
    expect(ChartMath.isIndexVisible(2, 3, 'start')).toBe(false)
    expect(ChartMath.isIndexVisible(2, 3, 'end')).toBe(true)
    expect(ChartMath.isIndexVisible(0, 3, 'end')).toBe(false)
    expect(ChartMath.isIndexVisible(0, 3, 'none')).toBe(false)

    const usedKeys = new Set<string>()
    expect(ChartMath.getUniqueKey('tick-50%', usedKeys)).toBe('tick-50%')
    expect(ChartMath.getUniqueKey('tick-50%', usedKeys)).toBe('tick-50%-1')
    expect(ChartMath.getUniqueKey('tick-50%', usedKeys)).toBe('tick-50%-2')
  })

  it('rounds values by arbitrary step and resolves fraction digits safely', () => {
    expect(ChartMath.getFractionDigits(0.1)).toBe(1)
    expect(ChartMath.getFractionDigits(1)).toBe(0)
    expect(ChartMath.getFractionDigits(5)).toBe(0)
    expect(ChartMath.getFractionDigits(0.5)).toBe(1)
    expect(ChartMath.getFractionDigits(0.01)).toBe(2)
    expect(ChartMath.getFractionDigits(0.0001)).toBe(4)
    expect(ChartMath.getFractionDigits(0)).toBeUndefined()
    expect(ChartMath.getFractionDigits(-0.1)).toBeUndefined()
    expect(ChartMath.getFractionDigits(Number.NaN)).toBeUndefined()

    expect(ChartMath.roundByStep(33.33333333)).toBe(33.3)
    expect(ChartMath.roundByStep(66.66666667)).toBe(66.7)
    expect(ChartMath.roundByStep(33.3333, 1)).toBe(33)
    expect(ChartMath.roundByStep(66.6667, 1)).toBe(67)
    expect(ChartMath.roundByStep(33.3, 0.5)).toBe(33.5)
    expect(ChartMath.roundByStep(33.3, 5)).toBe(35)
    expect(ChartMath.roundByStep(33.3333, 0.01)).toBe(33.33)
    expect(ChartMath.roundByStep(33.33333, 0.0001)).toBe(33.3333)
    expect(ChartMath.roundByStep(33.3333, 0)).toBe(33.3333)
    expect(ChartMath.roundByStep(-33.36, 0.1)).toBe(-33.4)
    expect(ChartMath.roundByStep(-0.01, 0.1)).toBe(0)
    expect(ChartMath.roundByStep(Number.NaN, 0.1)).toBeNaN()
  })
})
