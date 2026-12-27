// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartTooltipDesign } from '../ChartTooltipDesign'
import type { ChartTooltipProps } from '../props'
import type { ChartTooltipClasses, ChartTooltipComponents, ChartTooltipExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartTooltipDesign', () => {
  it('sets aria-hidden on closed tooltip body and clears it when open', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartTooltipProps>({
      x: 40,
      y: 20,
      open: false,
      items: [{ name: 's1', label: '100', variant: 'solid' }]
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

    const body = host.querySelector('.d1-chartTooltip__body')
    expect(body?.getAttribute('aria-hidden')).toBe('true')

    props.open = true
    await nextTick()
    expect(body?.getAttribute('aria-hidden')).toBeNull()
  })
})
