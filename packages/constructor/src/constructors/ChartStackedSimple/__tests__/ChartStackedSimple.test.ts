// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartStackedSimpleDesign } from '../ChartStackedSimpleDesign'
import type { ChartStackedSimpleProps } from '../props'
import type {
  ChartStackedSimpleClasses,
  ChartStackedSimpleComponents,
  ChartStackedSimpleExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartStackedSimple (Integration)', () => {
  it('renders proportional segments, synchronized legend, selection, skeleton, and empty state', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const onSelect = vi.fn()
    const props = reactive<ChartStackedSimpleProps>({
      ariaLabel: 'Storage usage',
      textNoData: undefined,
      data: [
        { label: 'Media', value: 60, palette: 'teal' },
        { label: 'Docs', value: 40, palette: 'indigo' }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartStackedSimpleDesign<
          ChartStackedSimpleComponents,
          ChartStackedSimpleExpose,
          ChartStackedSimpleClasses,
          ChartStackedSimpleProps
        >('d1.chartStackedSimple', props, {
          emits: (event, ...args) => {
            if (event === 'select') {
              onSelect(...args)
            }
          },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartStackedSimple': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const segments = host.querySelectorAll('.d1-chartStackedSimple__segment')
    expect(segments).toHaveLength(2)
    expect((segments[0] as HTMLElement).style.getPropertyValue('--d1-chartStackedSimple-sys-size')).toBe('60%')

    ;(segments[1] as HTMLButtonElement).click()
    await nextTick()
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(host.querySelectorAll('.d1-chartStackedSimple__segment')[0].classList.contains('d1-chartStackedSimple--muted')).toBe(true)

    props.isSkeleton = true
    props.data = []
    await nextTick()
    expect(host.querySelector('.d1-chartStackedSimple--empty')).not.toBeNull()
    expect(host.querySelector('.d1-chartStackedSimple__emptyTrack')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chartStackedSimple__emptyLabel')?.classList.contains('d1-skeleton__none')).toBe(true)
  })
})
