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

  it('keeps the first non-null peer in series order and updates the index after data changes', ({ onTestFinished }) => {
    const scope = effectScope()
    onTestFinished(() => scope.stop())

    scope.run(() => {
      const props = reactive<ChartProps>({
        width: 200,
        height: 100,
        minX: 0,
        maxX: 2,
        minY: 0,
        maxY: 100,
        data: [
          { name: 'first', type: 'line', data: [{ x: 1, y: null }, { x: 1, y: 20 }, { x: 1, y: 30 }] },
          { name: 'second', type: 'bar', data: [{ x: 1, y: 40 }] },
          { name: 'third', type: 'line', data: [{ x: 2, y: 50 }] }
        ]
      })
      const chart = new Chart(props, ref<HTMLDivElement>(), new DesignName('d1.chart'))
      const series = chart.i('series')
      const point = series.getSeriesByName('second')[0]

      expect(series.getPeerPointsAtAxis(point).map(peer => [peer.name, peer.value])).toEqual([
        ['first', 20],
        ['second', 40]
      ])
      expect(series.getPeerPointsAtAxis(point, 'line')[0].item).toBe(series.getSeriesByName('first')[1])
      expect(series.getPeerPointsAtAxis({ ...point, indexByAxis: Number.NaN })).toEqual([])

      props.data = [{ name: 'updated', type: 'line', data: [{ x: 1, y: 70 }] }]
      expect(series.getPeerPointsAtAxis(point, 'bar')).toEqual([])
      expect(series.getPeerPointsAtAxis(point)).toMatchObject([{ name: 'updated', value: 70 }])
    })
  })

  it('preserves priority and document order when resolving label collisions', ({ onTestFinished }) => {
    const scope = effectScope()
    onTestFinished(() => scope.stop())

    scope.run(() => {
      const root = document.createElement('div')
      const naming = new DesignName('d1.chart')
      const chart = new Chart({ labelCollisionGap: 0 }, ref(root), naming)
      const overlap = chart.i('overlap')
      const positions = [0, 8, 16, 40, 48, 56, 80, 80]
      const labels = positions.map((_, index) => {
        const label = document.createElement('span')
        label.dataset.chartLabel = 'true'
        label.dataset.chartLabelPriority = String(index < 2 || index === 5)
        vi.spyOn(label, 'getBoundingClientRect').mockImplementation(
          () => new DOMRect(positions[index], 0, index === 7 ? 0 : 10, index === 7 ? 0 : 10)
        )
        root.append(label)
        return label
      })
      const hidden = (): boolean[] => labels.map(label => label.dataset.chartLabelHidden === 'true')

      overlap.checkCollisions()
      expect(hidden()).toEqual([false, true, false, true, true, false, false, false])
      expect(labels[1].classList.contains(`${naming.getSubClass('label')}--hide`)).toBe(true)

      positions[1] = 100
      positions[4] = 120
      overlap.checkCollisions()
      expect(hidden()).toEqual(Array(labels.length).fill(false))
      expect(labels[1].classList.contains(`${naming.getSubClass('label')}--hide`)).toBe(false)
    })
  })
})
