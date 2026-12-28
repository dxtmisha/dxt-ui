// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import { ChartAxisItems } from '../ChartAxisItems'
import type { ChartAxisProps } from '../props'

describe('ChartAxisItems', () => {
  it('formats explicit items, preserves numeric 0, skips null/empty/NaN, and deduplicates keys', () => {
    const scope = effectScope()
    const props = reactive<ChartAxisProps>({
      axis: 'x',
      items: [
        { key: 'dup', label: 0, position: '0%', priority: true },
        { key: 'dup', label: Number.NaN, position: '10%' },
        { key: 'dup', label: null, position: '20%' },
        { key: 'dup', label: '', position: '30%' },
        { key: 'dup', label: 125.4, labelShort: '125', labelSecondary: 'k', position: '100%' }
      ]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const axisItems = new ChartAxisItems(props, () => context)
      const items = axisItems.items.value

      expect(axisItems.getAxis()).toBe('x')
      expect(items).toHaveLength(2)
      expect(items[0].key).toBe('dup')
      expect(items[0].label).toBe('0')
      expect(items[0].priority).toBe(true)
      expect(items[1].key).toBe('dup-1')
      expect(items[1].labelShort).toBe('125')
      expect(items[1].labelSecondary).toBe('k')
    })

    scope.stop()
  })

  it('deduplicates tick keys when paddingX >= 50 and handles custom gridLines showLabel=false', () => {
    const scope = effectScope()
    const props = reactive<ChartAxisProps>({
      axis: 'x',
      minX: 0,
      maxX: 100,
      paddingX: 50,
      tickCountX: 4,
      gridLines: [
        { name: 'hidden', x: 50, label: 'Hidden', showLabel: false },
        { name: 'shown', x: 50, label: 'Shown' },
        { name: 'shown', x: 75, label: 0 }
      ]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const axisItems = new ChartAxisItems(props, () => context)
      const items = axisItems.items.value
      const keys = items.map(item => item.key)

      expect(new Set(keys).size).toBe(keys.length)
      expect(items.some(item => item.label === 'Hidden')).toBe(false)
      expect(items.some(item => item.label === 'Shown')).toBe(true)
      expect(items.some(item => item.label === '0')).toBe(true)
    })

    scope.stop()
  })

  it('applies tickRounding to both auto ticks and explicit numeric labels', () => {
    const scope = effectScope()
    const autoProps = reactive<ChartAxisProps>({
      axis: 'y',
      minY: 0,
      maxY: 100,
      tickCountY: 4
    })
    const explicitProps = reactive<ChartAxisProps>({
      axis: 'x',
      items: [{ key: 'value', label: 125.678, position: '50%' }]
    })

    scope.run(() => {
      const autoContext = new ChartContextInclude(() => autoProps)
      const autoItems = new ChartAxisItems(autoProps, () => autoContext)

      expect(autoItems.items.value.map(item => item.label)).toEqual(['0', '33.3', '66.7', '100'])

      autoProps.tickRounding = 1
      expect(autoItems.items.value.map(item => item.label)).toEqual(['0', '33', '67', '100'])

      autoProps.tickRounding = 0
      expect(autoItems.items.value.map(item => item.label)).toEqual(['0', '33.333', '66.667', '100'])

      const explicitContext = new ChartContextInclude(() => explicitProps)
      const explicitItems = new ChartAxisItems(explicitProps, () => explicitContext)

      expect(explicitItems.items.value[0].label).toBe('125.7')

      explicitProps.tickRounding = 1
      expect(explicitItems.items.value[0].label).toBe('126')

      explicitProps.tickRounding = 0
      expect(explicitItems.items.value[0].label).toBe('125.678')
    })

    scope.stop()
  })
})
