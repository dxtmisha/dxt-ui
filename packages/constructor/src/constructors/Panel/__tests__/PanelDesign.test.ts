// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { PanelDesign } from '../PanelDesign'
import type { PanelPropsBasic } from '../props'
import type { PanelClasses, PanelComponents, PanelExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

describe('PanelDesign (isolated class)', () => {
  it('should render the root element, merge attributes and classes, and expose elementHtml', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const onClick = vi.fn()
    let exposed: { elementHtml?: { value?: HTMLDivElement } } = {}

    const Inner = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({ main: { 'd1-panel': true } }))
        const design = new PanelDesign<PanelComponents, PanelExpose, PanelClasses, PanelPropsBasic>(
          'd1.panel',
          {},
          { classes }
        )

        exposed = design.expose() as typeof exposed
        return design.render()
      }
    })
    const host = document.createElement('div')
    const app = createApp(defineComponent({
      setup: () => () => h(Inner, { class: 'extra-panel', onClick })
    }))
    app.mount(host)
    cleanups.push(() => app.unmount())

    const root = host.firstElementChild as HTMLDivElement
    expect(root.tagName).toBe('DIV')
    expect(root.classList.contains('d1-panel')).toBe(true)
    expect(root.classList.contains('extra-panel')).toBe(true)
    expect(root.childElementCount).toBe(0)
    expect(exposed.elementHtml?.value).toBe(root)

    root.click()
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(warnSpy).not.toHaveBeenCalled()
  })
})
