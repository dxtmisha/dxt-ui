// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartAxisDesign } from '../ChartAxisDesign'
import type { ChartAxisProps } from '../props'
import type { ChartAxisClasses, ChartAxisComponents, ChartAxisExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartAxis (Integration)', () => {
  it('renders dual measure/value nodes with data-chart-label attributes and updates axis class', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartAxisProps>({
      axis: 'x',
      items: [
        { label: 'Jan', labelShort: 'J', position: '0%', priority: true },
        { label: 'Feb', labelShort: 'F', position: '100%', priority: true }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartAxisDesign<
          ChartAxisComponents,
          ChartAxisExpose,
          ChartAxisClasses,
          ChartAxisProps
        >('d1.chartAxis', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartAxis': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('.d1-chartAxis') as HTMLDivElement
    expect(root.classList.contains('d1-chartAxis--axis--x')).toBe(true)
    expect(host.querySelectorAll('[data-chart-label="true"]')).toHaveLength(2)
    expect(host.querySelectorAll('[data-chart-label-priority="true"]')).toHaveLength(2)

    props.axis = 'y'
    await nextTick()
    expect(root.classList.contains('d1-chartAxis--axis--y')).toBe(true)
  })
})
