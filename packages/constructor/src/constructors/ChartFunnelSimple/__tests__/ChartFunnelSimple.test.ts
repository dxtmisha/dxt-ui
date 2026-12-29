// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartFunnelSimpleDesign } from '../ChartFunnelSimpleDesign'
import type { ChartFunnelSimpleProps } from '../props'
import type {
  ChartFunnelSimpleClasses,
  ChartFunnelSimpleComponents,
  ChartFunnelSimpleExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartFunnelSimple (Integration)', () => {
  it('renders funnel stages, conversion badges, skeleton classes, and empty state', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartFunnelSimpleProps>({
      ariaLabel: 'Sales funnel',
      textNoData: undefined,
      data: [
        { label: 'Leads', value: 500, palette: 'teal' },
        { label: 'Qualified', value: 250, palette: 'sky' },
        { label: 'Won', value: 50, palette: 'emerald' }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartFunnelSimpleDesign<
          ChartFunnelSimpleComponents,
          ChartFunnelSimpleExpose,
          ChartFunnelSimpleClasses,
          ChartFunnelSimpleProps
        >('d1.chartFunnelSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartFunnelSimple': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelectorAll('.d1-chartFunnelSimple__item')).toHaveLength(3)
    expect(host.querySelectorAll('.d1-chartFunnelSimple__conversion')).toHaveLength(2)
    expect(host.querySelector('.d1-chartFunnelSimple__conversion')?.textContent).toContain('50%')

    props.isSkeleton = true
    props.data = []
    await nextTick()
    expect(host.querySelector('.d1-chartFunnelSimple--empty')).not.toBeNull()
    expect(host.querySelectorAll('.d1-chartFunnelSimple__emptyBar')).toHaveLength(4)
    expect(host.querySelector('.d1-chartFunnelSimple__emptyLabel')?.classList.contains('d1-skeleton__none')).toBe(true)
  })
})
