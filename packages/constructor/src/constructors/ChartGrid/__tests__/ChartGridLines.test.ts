// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import { ChartGridLines } from '../ChartGridLines'
import type { ChartGridProps } from '../props'

describe('ChartGridLines', () => {
  it('computes tick lines, custom lines, paddingTop startY, viewBox, and strokeWidth', () => {
    const scope = effectScope()
    const props = reactive<ChartGridProps>({
      width: 400,
      height: 200,
      resolution: 2,
      minX: 0,
      maxX: 100,
      minY: 0,
      maxY: 100,
      paddingTop: 5,
      tickCountX: 3,
      tickCountY: 3,
      gridLines: [
        { name: 'zero', x: 0, y: 0 },
        { name: 'hidden', x: 50, y: 50, line: false },
        { name: 'mid', x: 50, y: 50 }
      ]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const lines = new ChartGridLines(() => context)

      expect(lines.hasViewBox()).toBe(true)
      expect(lines.viewBox).toBe('0 0 200 100')
      expect(lines.strokeWidth).toBe(0.5)
      expect(lines.isShowX()).toBe(true)
      expect(lines.isShowY()).toBe(true)

      expect(lines.linesX.value).toEqual([
        { key: 'tick-x-0%', x1: '0%', x2: '0%', y1: '10%', y2: '100%' },
        { key: 'tick-x-50%', x1: '50%', x2: '50%', y1: '10%', y2: '100%' },
        { key: 'tick-x-100%', x1: '100%', x2: '100%', y1: '10%', y2: '100%' },
        { key: 'custom-x-zero', x1: '0%', x2: '0%', y1: '10%', y2: '100%' },
        { key: 'custom-x-mid', x1: '50%', x2: '50%', y1: '10%', y2: '100%' }
      ])
      expect(lines.linesY.value).toEqual([
        { key: 'tick-y-55%', x1: '0%', x2: '100%', y1: '55%', y2: '55%' },
        { key: 'tick-y-10%', x1: '0%', x2: '100%', y1: '10%', y2: '10%' },
        { key: 'custom-y-mid', x1: '0%', x2: '100%', y1: '55%', y2: '55%' }
      ])
      expect(lines.items.value).toHaveLength(8)

      props.showBaseline = false
      expect(lines.linesY.value).toEqual([
        { key: 'tick-y-100%', x1: '0%', x2: '100%', y1: '100%', y2: '100%' },
        { key: 'tick-y-55%', x1: '0%', x2: '100%', y1: '55%', y2: '55%' },
        { key: 'tick-y-10%', x1: '0%', x2: '100%', y1: '10%', y2: '10%' },
        { key: 'custom-y-zero', x1: '0%', x2: '100%', y1: '100%', y2: '100%' },
        { key: 'custom-y-mid', x1: '0%', x2: '100%', y1: '55%', y2: '55%' }
      ])
      expect(lines.items.value).toHaveLength(10)
    })

    scope.stop()
  })

  it('deduplicates colliding VNode keys when paddingX >= 50 or custom line names repeat', () => {
    const scope = effectScope()
    const props = reactive<ChartGridProps>({
      minX: 0,
      maxX: 100,
      minY: 0,
      maxY: 100,
      paddingX: 50,
      tickCountX: 4,
      tickCountY: 0,
      gridLines: [
        { name: 'dup', x: 10, y: 10 },
        { name: 'dup', x: 20, y: 20 }
      ]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const lines = new ChartGridLines(() => context)
      const keysX = lines.linesX.value.map(line => line.key)
      const keysY = lines.linesY.value.map(line => line.key)

      expect(new Set(keysX).size).toBe(keysX.length)
      expect(new Set(keysY).size).toBe(keysY.length)
      expect(keysX).toEqual([
        'tick-x-50%',
        'tick-x-50%-1',
        'tick-x-50%-2',
        'tick-x-50%-3',
        'custom-x-dup',
        'custom-x-dup-1'
      ])
      expect(keysY).toEqual([
        'custom-y-dup',
        'custom-y-dup-1'
      ])
    })

    scope.stop()
  })

  it('reports hasViewBox false when dimensions are absent or non-positive and handles equal bounds', () => {
    const scope = effectScope()
    const props = reactive<ChartGridProps>({
      minX: 50,
      maxX: 50,
      minY: -10,
      maxY: -10,
      tickCountX: 0,
      tickCountY: 0,
      gridLines: [
        { name: 'center', x: 50, y: -10 }
      ]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const lines = new ChartGridLines(() => context)

      expect(lines.hasViewBox()).toBe(false)
      expect(lines.strokeWidth).toBe(1)
      expect(lines.linesX.value[0].x1).toBe('50%')
      expect(lines.linesY.value[0].y1).toBe('50%')

      props.width = 0
      props.height = 100
      expect(lines.hasViewBox()).toBe(false)

      props.width = 200
      props.height = 100
      props.resolution = 0
      expect(lines.hasViewBox()).toBe(true)
      expect(lines.strokeWidth).toBe(1)
    })

    scope.stop()
  })

  it('filters vertical and horizontal lines according to gridVisibility', () => {
    const scope = effectScope()
    const props = reactive<ChartGridProps>({
      tickCountX: 3,
      tickCountY: 2,
      gridVisibility: 'all'
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const lines = new ChartGridLines(() => context)

      expect(lines.items.value).toHaveLength(4)

      props.gridVisibility = 'x'
      expect(lines.isShowX()).toBe(true)
      expect(lines.isShowY()).toBe(false)
      expect(lines.items.value).toHaveLength(3)

      props.gridVisibility = 'y'
      expect(lines.isShowX()).toBe(false)
      expect(lines.isShowY()).toBe(true)
      expect(lines.items.value).toHaveLength(1)

      props.showBaseline = false
      expect(lines.items.value).toHaveLength(2)

      props.gridVisibility = 'none'
      expect(lines.isShowX()).toBe(false)
      expect(lines.isShowY()).toBe(false)
      expect(lines.items.value).toHaveLength(0)
    })

    scope.stop()
  })

  it('aligns vertical lines with Y tick plot bounds when paddingY and paddingTop are non-zero', () => {
    const scope = effectScope()
    const props = reactive<ChartGridProps>({
      minX: 0,
      maxX: 100,
      minY: 0,
      maxY: 100,
      paddingY: 8,
      paddingTop: 6,
      tickCountX: 3,
      tickCountY: 3,
      gridLines: [
        { name: 'mid', x: 50 }
      ]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const lines = new ChartGridLines(() => context)
      const tickYPositions = lines.linesY.value.map(line => line.y1)

      expect(tickYPositions).toEqual(['92%', '56%', '20%'])
      expect(lines.linesX.value.every(line => line.y1 === '20%' && line.y2 === '92%')).toBe(true)
    })

    scope.stop()
  })
})
