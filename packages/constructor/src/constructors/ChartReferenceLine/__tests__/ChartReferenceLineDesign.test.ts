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

describe('ChartReferenceLineDesign', () => {
  it('renders positioned items and omits badge label element when empty', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartReferenceLineProps>({
      name: 'goal',
      minY: 0,
      maxY: 100,
      lineStyle: 'dotted',
      palette: 'warning',
      data: [
        { x: 0, y: 50, label: 'Goal' },
        { x: 0, y: 20, label: '' }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartReferenceLineDesign<
          ChartReferenceLineComponents,
          ChartReferenceLineExpose,
          ChartReferenceLineClasses,
          ChartReferenceLineProps
        >('d1.chartReferenceLine', props, {
          classes: computed<ConstrClasses>(() => ({
            main: {
              'd1-chartReferenceLine': true,
              'd1-chartReferenceLine--lineStyle--dotted': true
            }
          }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelectorAll('.d1-chartReferenceLine__item')).toHaveLength(2)
    expect(host.querySelectorAll('.d1-chartReferenceLine__label')).toHaveLength(1)
    expect(host.querySelector('.d1-chartReferenceLine__label')?.textContent).toBe('Goal')
  })
})
