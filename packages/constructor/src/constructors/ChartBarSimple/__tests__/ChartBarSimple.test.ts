// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartBarSimpleDesign } from '../ChartBarSimpleDesign'
import type { ChartBarSimpleProps } from '../props'
import type { ChartBarSimpleClasses, ChartBarSimpleComponents, ChartBarSimpleExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartBarSimple (Integration)', () => {
  it('renders proportional HTML bars with figure ARIA role', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartBarSimpleProps>({
      ariaLabel: 'Country distribution',
      width: 320,
      textNoData: undefined,
      data: [
        { label: 'VN', value: 100, palette: 'teal' },
        { label: 'US', value: 50, palette: 'indigo' }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartBarSimpleDesign<
          ChartBarSimpleComponents,
          ChartBarSimpleExpose,
          ChartBarSimpleClasses,
          ChartBarSimpleProps
        >('d1.chartBarSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartBarSimple': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('.d1-chartBarSimple') as HTMLDivElement
    expect(root.getAttribute('role')).toBe('figure')
    expect(root.getAttribute('aria-label')).toBe('Country distribution')

    const items = host.querySelectorAll('.d1-chartBarSimple__item')
    expect(items).toHaveLength(2)
    expect((items[0] as HTMLElement).style.getPropertyValue('--d1-chartBarSimple-sys-size')).toBe('100%')
    expect((items[1] as HTMLElement).style.getPropertyValue('--d1-chartBarSimple-sys-size')).toBe('50%')

    props.isSkeleton = true
    await nextTick()
    expect(host.querySelector('.d1-chartBarSimple__bar')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chartBarSimple__valueLabel span')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(host.querySelector('.d1-chartBarSimple__label span')?.classList.contains('d1-skeleton__textVariant')).toBe(true)

    props.data = []
    await nextTick()
    expect(root.classList.contains('d1-chartBarSimple--empty')).toBe(true)
    expect(host.querySelectorAll('.d1-chartBarSimple__emptyBar')).toHaveLength(5)
    expect(host.querySelector('.d1-chartBarSimple__emptyBar')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chartBarSimple__emptyLabel')?.textContent).toBe('No data')
    expect(host.querySelector('.d1-chartBarSimple__emptyLabel')?.classList.contains('d1-skeleton__none')).toBe(true)

    props.textNoData = 'Empty chart'
    await nextTick()
    expect(host.querySelector('.d1-chartBarSimple__emptyLabel')?.textContent).toBe('Empty chart')
  })

  it('safely falls back to empty state when data prop is omitted at runtime', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<Partial<ChartBarSimpleProps>>({}) as ChartBarSimpleProps

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartBarSimpleDesign<
          ChartBarSimpleComponents,
          ChartBarSimpleExpose,
          ChartBarSimpleClasses,
          ChartBarSimpleProps
        >('d1.chartBarSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartBarSimple': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelector('.d1-chartBarSimple--empty')).not.toBeNull()
    expect(host.querySelector('.d1-chartBarSimple__emptyLabel')?.textContent).toBe('No data')
  })
})
