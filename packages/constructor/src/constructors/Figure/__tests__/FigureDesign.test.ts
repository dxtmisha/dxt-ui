// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { FigureDesign } from '../FigureDesign'
import type { FigureProps } from '../props'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).forEach(cleanup => cleanup())
})

function mountDesign(props: FigureProps, classesExtra: ConstrClasses = { main: {} }) {
  let design!: FigureDesign<any, any, any, any>
  const container = document.createElement('div')

  const app = createApp({
    render: () => h(defineComponent({
      setup() {
        design = new FigureDesign('d1.figure', props, { classes: computed(() => classesExtra) })
        return design.render()
      }
    }))
  })

  app.mount(container)
  cleanups.push(() => app.unmount())

  return { design, element: container.firstElementChild as HTMLElement }
}

describe('FigureDesign', () => {
  it('names the root element and applies the classes of the design system', () => {
    const { element } = mountDesign({}, { main: { 'd1-figure--test': true } })

    expect(element.className).toContain('d1-figure')
    expect(element.className).toContain('d1-figure--test')
  })
})
