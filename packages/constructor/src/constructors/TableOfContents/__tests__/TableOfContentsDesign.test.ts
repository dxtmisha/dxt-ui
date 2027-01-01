// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { TableOfContentsDesign } from '../TableOfContentsDesign'
import type { TableOfContentsProps } from '../props'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).forEach(cleanup => cleanup())
})

function mountDesign(props: TableOfContentsProps, classesExtra: ConstrClasses = { main: {} }) {
  let design!: TableOfContentsDesign<any, any, any, any>
  const container = document.createElement('div')

  const app = createApp({
    render: () => h(defineComponent({
      setup() {
        design = new TableOfContentsDesign('d1.tableOfContents', props, { classes: computed(() => classesExtra) })
        return design.render()
      }
    }))
  })

  app.mount(container)
  cleanups.push(() => app.unmount())

  return { design, element: container.firstElementChild as HTMLElement }
}

describe('TableOfContentsDesign', () => {
  it('names the root element and applies the classes of the design system', () => {
    const { element } = mountDesign({}, { main: { 'd1-tableOfContents--test': true } })

    expect(element.className).toContain('d1-tableOfContents')
    expect(element.className).toContain('d1-tableOfContents--test')
  })
})
