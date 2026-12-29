// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartGaugeSimpleDesign } from '../ChartGaugeSimpleDesign'
import type { ChartGaugeSimpleProps } from '../props'
import type {
  ChartGaugeSimpleClasses,
  ChartGaugeSimpleComponents,
  ChartGaugeSimpleExpose
} from '../types'

let container: HTMLDivElement | undefined
let activeApp: ReturnType<typeof createApp> | undefined

function mountGauge(initialProps: ChartGaugeSimpleProps, onSelect = vi.fn()) {
  const props = reactive<ChartGaugeSimpleProps>({ ...initialProps })

  container = document.createElement('div')
  document.body.appendChild(container)

  activeApp = createApp(defineComponent({
    setup() {
      const design = new ChartGaugeSimpleDesign<
        ChartGaugeSimpleComponents,
        ChartGaugeSimpleExpose,
        ChartGaugeSimpleClasses,
        ChartGaugeSimpleProps
      >('d1.chartGaugeSimple', props, {
        emits: (event: string, ...args: unknown[]) => {
          if (event === 'select') {
            onSelect(...args)
          }
        },
        classes: computed<ConstrClasses>(() => ({
          main: { 'd1-chartGaugeSimple': true }
        }))
      })

      return design.render()
    }
  }))

  activeApp.mount(container)

  return { container, props, onSelect }
}

afterEach(() => {
  activeApp?.unmount()
  activeApp = undefined
  container?.remove()
  container = undefined
})

describe('ChartGaugeSimple', () => {
  it('renders single gauge arc, target tick, and center KPI readout', () => {
    const { container: root } = mountGauge({
      value: 72,
      min: 0,
      max: 100,
      target: 85,
      label: 'CPU Load',
      unit: '%',
      shape: 'semicircle'
    })

    expect(root.querySelectorAll('.d1-chartGaugeSimple__track').length).toBe(1)
    expect(root.querySelectorAll('.d1-chartGaugeSimple__arc').length).toBe(1)
    expect(root.querySelectorAll('.d1-chartGaugeSimple__target').length).toBe(1)
    expect(root.querySelector('.d1-chartGaugeSimple__centerValue')?.textContent).toBe('72%')
    expect(root.querySelector('.d1-chartGaugeSimple__centerLabel')?.textContent).toBe('CPU Load')
  })

  it('renders multi-ring radial bars with interactive legend and emits select on click', () => {
    const { container: root, onSelect } = mountGauge({
      shape: 'circle',
      data: [
        { label: 'Move', value: 82, palette: 'rose', unit: '%' },
        { label: 'Exercise', value: 64, palette: 'emerald', unit: '%' },
        { label: 'Stand', value: 91, palette: 'indigo', unit: '%' }
      ]
    })

    const arcs = root.querySelectorAll('.d1-chartGaugeSimple__arc')
    const legendButtons = root.querySelectorAll<HTMLButtonElement>('button.d1-chartGaugeSimple__legendItem')

    expect(arcs.length).toBe(3)
    expect(legendButtons.length).toBe(3)

    legendButtons[1].click()
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect.mock.calls[0][0].label).toBe('Exercise')
  })

  it('renders empty state when neither value nor data is provided', () => {
    const { container: root } = mountGauge({
      textNoData: 'No metrics'
    })

    expect(root.querySelector('.d1-chartGaugeSimple__empty')).not.toBeNull()
    expect(root.querySelector('.d1-chartGaugeSimple__emptyLabel')?.textContent).toBe('No metrics')
  })
})
