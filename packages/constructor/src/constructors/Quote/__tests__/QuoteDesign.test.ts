// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { QuoteDesign } from '../QuoteDesign'
import type { QuoteProps } from '../props'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).forEach(cleanup => cleanup())
})

function mountDesign(props: QuoteProps, classesExtra: ConstrClasses = { main: {} }) {
  let design!: QuoteDesign<any, any, any, any>
  const container = document.createElement('div')

  const app = createApp({
    render: () => h(defineComponent({
      setup() {
        design = new QuoteDesign('d1.quote', props, { classes: computed(() => classesExtra) })
        return design.render()
      }
    }))
  })

  app.mount(container)
  cleanups.push(() => app.unmount())

  return { design, element: container.firstElementChild as HTMLElement }
}

describe('QuoteDesign', () => {
  it('names the root element and applies the classes of the design system', () => {
    const { element } = mountDesign({}, { main: { 'd1-quote--test': true } })

    expect(element.className).toContain('d1-quote')
    expect(element.className).toContain('d1-quote--test')
  })
})
