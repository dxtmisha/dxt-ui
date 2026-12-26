// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartReferenceLineDesign } from '../ChartReferenceLineDesign'
import type { ChartReferenceLineProps } from '../props'
import type { ChartReferenceLineClasses, ChartReferenceLineComponents, ChartReferenceLineExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartReferenceLine (Integration)', () => {
  it('renders dashed threshold line and badge label', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartReferenceLineProps>({
      name: 'goal',
      minValueY: 0,
      maxValueY: 100,
      data: [{ x: 0, y: 50, label: 'Goal' }]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartReferenceLineDesign<
          ChartReferenceLineComponents,
          ChartReferenceLineExpose,
          ChartReferenceLineClasses,
          ChartReferenceLineProps
        >('d1.chartReferenceLine', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartReferenceLine': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelectorAll('.d1-chartReferenceLine__item')).toHaveLength(1)
    expect(host.querySelector('.d1-chartReferenceLine__label')?.textContent).toBe('Goal')
  })
})
