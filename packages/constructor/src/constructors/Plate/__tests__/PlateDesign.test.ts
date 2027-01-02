// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import './testWarnings'
import { PlateDesign } from '../PlateDesign'
import type { PlatePropsBasic } from '../props'
import type { PlateClasses, PlateComponents, PlateExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
})

describe('PlateDesign (isolated class)', () => {
  it('should render the root element, merge attributes and classes, and expose elementHtml', () => {
    const onClick = vi.fn()
    let exposed: { elementHtml?: { value?: HTMLDivElement } } = {}

    const Inner = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({ main: { 'd1-plate': true } }))
        const design = new PlateDesign<PlateComponents, PlateExpose, PlateClasses, PlatePropsBasic>(
          'd1.plate',
          {},
          { classes }
        )

        exposed = design.expose() as typeof exposed
        return design.render()
      }
    })
    const host = document.createElement('div')
    const app = createApp(defineComponent({
      setup: () => () => h(Inner, { class: 'extra-plate', onClick })
    }))
    app.mount(host)
    cleanups.push(() => app.unmount())

    const root = host.firstElementChild as HTMLDivElement
    expect(root.tagName).toBe('DIV')
    expect(root.classList.contains('d1-plate')).toBe(true)
    expect(root.classList.contains('extra-plate')).toBe(true)
    expect(root.childElementCount).toBe(0)
    expect(exposed.elementHtml?.value).toBe(root)

    root.click()
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
