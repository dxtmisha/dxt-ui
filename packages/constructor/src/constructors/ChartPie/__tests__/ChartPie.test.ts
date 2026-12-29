// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartPieDesign } from '../ChartPieDesign'
import type { ChartPieProps } from '../props'
import type {
  ChartPieClasses,
  ChartPieComponents,
  ChartPieExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartPie (Integration)', () => {
  it('renders donut slices, center summary, interactive legend, skeleton, and empty state', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const onSelect = vi.fn()
    const props = reactive<ChartPieProps>({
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
        const design = new ChartPieDesign<
          ChartPieComponents,
          ChartPieExpose,
          ChartPieClasses,
          ChartPieProps
        >('d1.chartPie', props, {
          emits: (event, ...args) => {
            if (event === 'select') {
              onSelect(...args)
            }
          },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartPie': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelectorAll('.d1-chartPie__slice')).toHaveLength(2)
    expect(host.querySelectorAll('.d1-chartPie__legendItem')).toHaveLength(2)
    expect(host.querySelector('.d1-chartPie__centerValue')?.textContent).toBe('100')
    expect(host.querySelector('.d1-chartPie__centerLabel')?.textContent).toBe('Total')

    const secondLegendButton = host.querySelectorAll('.d1-chartPie__legendItem')[1] as HTMLButtonElement
    secondLegendButton.click()
    await nextTick()
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(host.querySelector('.d1-chartPie__centerLabel')?.textContent).toBe('Services')

    props.isSkeleton = true
    await nextTick()
    expect(host.querySelector('.d1-chartPie__visual')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chartPie__centerValue')?.classList.contains('d1-skeleton__text')).toBe(true)

    props.data = []
    await nextTick()
    expect(host.querySelector('.d1-chartPie--empty')).not.toBeNull()
    expect(host.querySelector('.d1-chartPie__emptyRing')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chartPie__emptyLabel')?.textContent).toBe('No data')
    expect(host.querySelector('.d1-chartPie__emptyLabel')?.classList.contains('d1-skeleton__none')).toBe(true)

    props.textNoData = 'Nothing to show'
    await nextTick()
    expect(host.querySelector('.d1-chartPie__emptyLabel')?.textContent).toBe('Nothing to show')
  })
})
