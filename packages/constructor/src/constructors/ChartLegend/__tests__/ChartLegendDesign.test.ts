// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartLegendDesign } from '../ChartLegendDesign'
import type { ChartLegendProps } from '../props'
import type { ChartLegendClasses, ChartLegendComponents, ChartLegendExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartLegendDesign', () => {
  it('renders native button controls inside list items and supports custom item slot', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const emits = vi.fn()
    const props = reactive<ChartLegendProps>({
      ariaLabel: 'Metrics legend',
      items: [
        { name: 'dup', label: 'Metric A', palette: 'blue' },
        { name: 'dup', label: 'Metric B', palette: 'red' }
      ]
    })

    const Inner = defineComponent({
      setup() {
        const design = new ChartLegendDesign<
          ChartLegendComponents,
          ChartLegendExpose,
          ChartLegendClasses,
          ChartLegendProps
        >('d1.chartLegend', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartLegend': true } }))
        })

        return design.render()
      }
    })

    const app = createApp({
      render: () => h(Inner, null, {
        item: ({ item, index }: { item: { label: string }, index: number }) => h(
          'span',
          { class: 'custom-legend-slot' },
          `${index}:${item.label}`
        )
      })
    })

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const buttons = host.querySelectorAll('li[role="listitem"] > button[type="button"]')
    expect(buttons).toHaveLength(2)
    expect(host.querySelectorAll('.custom-legend-slot')).toHaveLength(2)
    expect(host.querySelector('.custom-legend-slot')?.textContent).toBe('0:Metric A')

    ;(buttons[1] as HTMLButtonElement).click()
    expect(emits).toHaveBeenCalledWith('select', props.items?.[1])
  })
})
