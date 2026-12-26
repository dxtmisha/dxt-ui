// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartTooltipDesign } from '../ChartTooltipDesign'
import type { ChartTooltipProps } from '../props'
import type { ChartTooltipClasses, ChartTooltipComponents, ChartTooltipExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartTooltip (Integration)', () => {
  it('renders reactive tooltip items without teleport and supports custom item slot', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartTooltipProps>({
      x: 50,
      y: 25,
      items: [{ name: 's1', seriesLabel: 'Profit', label: '99' }]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartTooltipDesign<
          ChartTooltipComponents,
          ChartTooltipExpose,
          ChartTooltipClasses,
          ChartTooltipProps
        >('d1.chartTooltip', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartTooltip': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelector('.d1-chartTooltip__label')?.textContent).toBe('Profit: 99')
    expect(host.querySelector('.d1-chartTooltip--open')).not.toBeNull()

    const slotHost = document.createElement('div')
    document.body.appendChild(slotHost)
    cleanups.push(() => slotHost.remove())

    const SlotHost = defineComponent({
      setup() {
        const design = new ChartTooltipDesign<
          ChartTooltipComponents,
          ChartTooltipExpose,
          ChartTooltipClasses,
          ChartTooltipProps
        >('d1.chartTooltip', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartTooltip': true } }))
        })

        return design.render()
      }
    })

    const slotApp = createApp({
      render: () => h(SlotHost, null, {
        item: ({ item }: { item: { label: string } }) => h('span', { class: 'custom-tip' }, `CUSTOM:${item.label}`)
      })
    })

    slotApp.mount(slotHost)
    cleanups.push(() => slotApp.unmount())
    await nextTick()

    expect(slotHost.querySelector('.custom-tip')?.textContent).toBe('CUSTOM:99')
  })
})
