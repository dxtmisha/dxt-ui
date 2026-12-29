// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartBulletSimpleDesign } from '../ChartBulletSimpleDesign'
import type { ChartBulletSimpleProps } from '../props'
import type {
  ChartBulletSimpleClasses,
  ChartBulletSimpleComponents,
  ChartBulletSimpleExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartBulletSimple (Integration)', () => {
  it('renders actual bar, target marker, meter role, achieved class, skeleton, and empty state', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartBulletSimpleProps>({
      ariaLabel: 'Sales goals',
      textNoData: undefined,
      data: [
        { label: 'Q1 Revenue', value: 92, target: 80, max: 100, palette: 'emerald', ranges: [50, 80, 100] }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartBulletSimpleDesign<
          ChartBulletSimpleComponents,
          ChartBulletSimpleExpose,
          ChartBulletSimpleClasses,
          ChartBulletSimpleProps
        >('d1.chartBulletSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartBulletSimple': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const row = host.querySelector('.d1-chartBulletSimple__item') as HTMLElement
    expect(row.classList.contains('d1-chartBulletSimple--achieved')).toBe(true)
    expect(row.style.getPropertyValue('--d1-chartBulletSimple-sys-size')).toBe('92%')
    expect(row.style.getPropertyValue('--d1-chartBulletSimple-sys-target')).toBe('80%')
    expect(host.querySelector('.d1-chartBulletSimple__track')?.getAttribute('role')).toBe('meter')
    expect(host.querySelectorAll('.d1-chartBulletSimple__range')).toHaveLength(3)
    expect(host.querySelector('.d1-chartBulletSimple__target')).not.toBeNull()

    props.isSkeleton = true
    props.data = []
    await nextTick()
    expect(host.querySelector('.d1-chartBulletSimple--empty')).not.toBeNull()
    expect(host.querySelector('.d1-chartBulletSimple__emptyTrack')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chartBulletSimple__emptyLabel')?.classList.contains('d1-skeleton__none')).toBe(true)
  })
})
