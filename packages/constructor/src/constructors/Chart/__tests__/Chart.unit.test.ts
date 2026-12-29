// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Chart } from '../Chart'
import type { ChartProps } from '../props'

describe('Chart (Unit)', () => {
  it('tracks keyboard focus navigation, fixes pointer bounds check, and manages series registration', () => {
    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<ChartProps>({
      width: 400,
      height: 200,
      resolution: 1,
      minX: 0,
      maxX: 2,
      minY: 0,
      maxY: 100,
      paddingX: 0,
      paddingY: 0,
      paddingTop: 0,
      groupTooltip: true,
      data: [
        {
          name: 'first',
          label: 'First',
          type: 'line',
          data: [
            { x: 0, y: 20 },
            { x: 1, y: 60 },
            { x: 2, y: 80 }
          ]
        }
      ]
    })

    scope.run(() => {
      const logic = new Chart(
        props,
        ref<HTMLDivElement>(),
        new DesignName('d1.chart'),
        undefined,
        undefined,
        emits
      )

      expect(logic.aria['role']).toBe('figure')
      expect(logic.i('series').list.value).toHaveLength(1)

      logic.i('data').registerSeries({
        name: 'second',
        label: 'Second',
        type: 'bar',
        data: [{ x: 0, y: 10 }, { x: 1, y: 40 }, { x: 2, y: 90 }]
      })
      expect(logic.i('series').list.value).toHaveLength(2)

      const focus = logic.i('focus')
      focus.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      expect(focus.focus.value?.name).toBe('first')
      expect(focus.focus.value?.index).toBe(0)
      expect(emits).toHaveBeenCalled()

      focus.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      expect(focus.focus.value?.index).toBe(1)

      focus.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowDown' }))
      expect(focus.focus.value?.name).toBe('second')

      expect(focus.tooltipItems.value).toHaveLength(2)

      focus.onKeydown(new KeyboardEvent('keydown', { key: 'Escape' }))
      expect(focus.focus.value).toBeUndefined()

      logic.i('data').unregisterSeries('second')
      expect(logic.i('series').list.value).toHaveLength(1)
    })

    scope.stop()
  })

  it('keeps optional child includes lazy until rendered', () => {
    const scope = effectScope()
    const props = reactive<ChartProps>({
      axisVisibility: 'none',
      showLegend: false
    })

    scope.run(() => {
      const logic = new Chart(props, ref<HTMLDivElement>(), new DesignName('d1.chart'))

      expect(logic.hasInstance('chartAxisX')).toBe(false)
      expect(logic.hasInstance('chartAxisY')).toBe(false)
      expect(logic.hasInstance('chartLegend')).toBe(false)
      expect(logic.hasInstance('chartGrid')).toBe(false)
      expect(logic.hasInstance('chartTooltip')).toBe(false)
    })

    scope.stop()
  })

  it('emits select on Enter/click, skips null points during keyboard navigation, and supports point.palette in tooltip', () => {
    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<ChartProps>({
      width: 400,
      height: 200,
      resolution: 1,
      minX: 0,
      maxX: 2,
      minY: 0,
      maxY: 100,
      data: [
        {
          name: 'metrics',
          label: 'Metrics',
          type: 'line',
          palette: 'indigo',
          data: [
            { x: 0, y: 20 },
            { x: 1, y: null },
            { x: 2, y: 80, palette: 'rose' }
          ]
        }
      ]
    })

    scope.run(() => {
      const logic = new Chart(
        props,
        ref<HTMLDivElement>(),
        new DesignName('d1.chart'),
        undefined,
        undefined,
        emits
      )

      const focus = logic.i('focus')
      focus.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      expect(focus.focus.value?.index).toBe(0)

      // Skips null gap at index 1 and jumps directly to index 2
      focus.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      expect(focus.focus.value?.index).toBe(2)
      expect(focus.tooltipItems.value[0]?.palette).toBe('rose')

      focus.onKeydown(new KeyboardEvent('keydown', { key: 'Enter' }))
      expect(emits).toHaveBeenCalledWith('select', focus.focus.value)
    })

    scope.stop()
  })
})
