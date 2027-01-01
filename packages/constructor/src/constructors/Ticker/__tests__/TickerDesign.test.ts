// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { TickerDesign } from '../TickerDesign'
import type { TickerProps } from '../props'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).forEach(cleanup => cleanup())
})

function mountDesign(props: TickerProps, classesExtra: ConstrClasses = { main: {} }) {
  let design!: TickerDesign<any, any, any, any>
  const container = document.createElement('div')

  const app = createApp({
    render: () => h(defineComponent({
      setup() {
        design = new TickerDesign('d1.ticker', props, { classes: computed(() => classesExtra) })
        return design.render()
      }
    }))
  })

  app.mount(container)
  cleanups.push(() => app.unmount())

  return { design, element: container.firstElementChild as HTMLElement }
}

describe('TickerDesign', () => {
  it('names the root element and applies the classes of the design system', () => {
    const { element } = mountDesign({}, { main: { 'd1-ticker--test': true } })

    expect(element.className).toContain('d1-ticker')
    expect(element.className).toContain('d1-ticker--test')
  })
})
