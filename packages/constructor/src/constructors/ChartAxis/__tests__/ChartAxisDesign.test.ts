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

describe('ChartAxisDesign', () => {
  it('initializes classes, exposes elementHtml, and renders dual measure/value nodes', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    let exposedElement: HTMLElement | undefined
    const props = reactive<ChartAxisProps>({
      axis: 'y',
      items: [{ key: 'first', label: '100', labelShort: '100', labelSecondary: 'USD', position: '0%', priority: true }]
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
        const expose = design.expose()

        exposedElement = undefined
        const render = design.render()
        return () => {
          exposedElement = expose.elementHtml?.value
          return render()
        }
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(exposedElement).toBe(host.querySelector('.d1-chartAxis'))
    expect(host.querySelector('.d1-chartAxis__measure')).not.toBeNull()
    expect(host.querySelector('.d1-chartAxis__value')?.getAttribute('data-chart-label-priority')).toBe('true')
    expect(host.querySelector('.d1-chartAxis__secondary')?.textContent).toBe('USD')
  })
})
