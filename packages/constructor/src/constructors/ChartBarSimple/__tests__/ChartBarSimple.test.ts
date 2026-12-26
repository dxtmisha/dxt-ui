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
    expect((items[0] as HTMLElement).style.getPropertyValue('--d1-chartBarSimple-sys-height')).toBe('100%')
    expect((items[1] as HTMLElement).style.getPropertyValue('--d1-chartBarSimple-sys-height')).toBe('50%')
  })
})
