// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartLegendDesign } from '../ChartLegendDesign'
import type { ChartLegendProps } from '../props'
import type { ChartLegendClasses, ChartLegendComponents, ChartLegendExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartLegend (Integration)', () => {
  it('renders legend list items and emits select on click', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const emits = vi.fn()
    const props = reactive<ChartLegendProps>({
      items: [
        { name: 'a', label: 'Series A', palette: 'indigo' },
        { name: 'b', label: 'Series B', palette: 'cerise' }
      ]
    })

    const app = createApp(defineComponent({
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
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const listItems = host.querySelectorAll('li[role="listitem"]')
    const buttons = host.querySelectorAll('button.d1-chartLegend__item[type="button"]')
    expect(listItems).toHaveLength(2)
    expect(buttons).toHaveLength(2)
    expect(listItems[0].classList.contains('d1-palette--indigo')).toBe(true)

    ;(buttons[1] as HTMLButtonElement).click()
    expect(emits).toHaveBeenCalledWith('select', props.items?.[1])
  })
})
