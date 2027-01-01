// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ArticleMetaDesign } from '../ArticleMetaDesign'
import type { ArticleMetaProps } from '../props'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).forEach(cleanup => cleanup())
})

function mountDesign(props: ArticleMetaProps, classesExtra: ConstrClasses = { main: {} }) {
  let design!: ArticleMetaDesign<any, any, any, any>
  const container = document.createElement('div')

  const app = createApp({
    render: () => h(defineComponent({
      setup() {
        design = new ArticleMetaDesign('d1.articleMeta', props, { classes: computed(() => classesExtra) })
        return design.render()
      }
    }))
  })

  app.mount(container)
  cleanups.push(() => app.unmount())

  return { design, element: container.firstElementChild as HTMLElement }
}

describe('ArticleMetaDesign', () => {
  it('names the root element and applies the classes of the design system', () => {
    const { element } = mountDesign({}, { main: { 'd1-articleMeta--test': true } })

    expect(element.className).toContain('d1-articleMeta')
    expect(element.className).toContain('d1-articleMeta--test')
  })
})
