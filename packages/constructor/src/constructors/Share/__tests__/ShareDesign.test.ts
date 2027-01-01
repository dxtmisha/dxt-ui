// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ShareDesign } from '../ShareDesign'
import type { ShareProps } from '../props'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).forEach(cleanup => cleanup())
})

function mountDesign(props: ShareProps, classesExtra: ConstrClasses = { main: {} }) {
  let design!: ShareDesign<any, any, any, any>
  const container = document.createElement('div')

  const app = createApp({
    render: () => h(defineComponent({
      setup() {
        design = new ShareDesign('d1.share', props, { classes: computed(() => classesExtra) })
        return design.render()
      }
    }))
  })

  app.mount(container)
  cleanups.push(() => app.unmount())

  return { design, element: container.firstElementChild as HTMLElement }
}

describe('ShareDesign', () => {
  it('names the root element and applies the classes of the design system', () => {
    const { element } = mountDesign({}, { main: { 'd1-share--test': true } })

    expect(element.className).toContain('d1-share')
    expect(element.className).toContain('d1-share--test')
  })
})
