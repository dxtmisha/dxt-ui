// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartPieSimpleDesign } from '../ChartPieSimpleDesign'
import type { ChartPieSimpleProps } from '../props'
import type {
  ChartPieSimpleClasses,
  ChartPieSimpleComponents,
  ChartPieSimpleExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartPieSimple (Integration)', () => {
  it('renders donut slices, center summary, interactive legend, skeleton, and empty state', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const onSelect = vi.fn()
    const props = reactive<ChartPieSimpleProps>({
      ariaLabel: 'Revenue breakdown',
      donut: true,
      centerLabel: 'Total',
      textNoData: undefined,
      data: [
        { label: 'Subscriptions', value: 60, palette: 'teal' },
        { label: 'Services', value: 40, palette: 'indigo' }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartPieSimpleDesign<
          ChartPieSimpleComponents,
          ChartPieSimpleExpose,
          ChartPieSimpleClasses,
          ChartPieSimpleProps
        >('d1.chartPieSimple', props, {
          emits: (event, ...args) => {
            if (event === 'select') {
              onSelect(...args)
            }
          },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartPieSimple': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelectorAll('.d1-chartPieSimple__slice')).toHaveLength(2)
    expect(host.querySelectorAll('.d1-chartPieSimple__legendItem')).toHaveLength(2)
    expect(host.querySelector('.d1-chartPieSimple__centerValue')?.textContent).toBe('100')
    expect(host.querySelector('.d1-chartPieSimple__centerLabel')?.textContent).toBe('Total')

    const secondLegendButton = host.querySelectorAll('.d1-chartPieSimple__legendItem')[1] as HTMLButtonElement
    secondLegendButton.click()
    await nextTick()
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(host.querySelector('.d1-chartPieSimple__centerLabel')?.textContent).toBe('Services')

    props.isSkeleton = true
    await nextTick()
    expect(host.querySelector('.d1-chartPieSimple__visual')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chartPieSimple__centerValue')?.classList.contains('d1-skeleton__text')).toBe(true)

    props.data = []
    await nextTick()
    expect(host.querySelector('.d1-chartPieSimple--empty')).not.toBeNull()
    expect(host.querySelector('.d1-chartPieSimple__emptyRing')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chartPieSimple__emptyLabel')?.textContent).toBe('No data')
    expect(host.querySelector('.d1-chartPieSimple__emptyLabel')?.classList.contains('d1-skeleton__none')).toBe(true)

    props.textNoData = 'Nothing to show'
    await nextTick()
    expect(host.querySelector('.d1-chartPieSimple__emptyLabel')?.textContent).toBe('Nothing to show')
  })
})
