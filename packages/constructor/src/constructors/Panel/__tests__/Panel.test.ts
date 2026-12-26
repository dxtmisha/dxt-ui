// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'

import { PanelDesign } from '../PanelDesign'
import type { PanelPropsBasic } from '../props'
import type { PanelClasses, PanelComponents, PanelExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

const TestPanel = defineComponent({
  name: 'TestPanel',
  props: {
    tag: {
      type: String,
      default: 'div'
    }
  },
  setup(props) {
    const design = new PanelDesign<PanelComponents, PanelExpose, PanelClasses, PanelPropsBasic>(
      'd1.panel',
      props
    )

    return design.render()
  }
})

describe('Panel (integration)', () => {
  it('should project slot content directly into the root and react to updates', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const label = ref('first')
    const host = document.createElement('div')
    const app = createApp(defineComponent({
      setup: () => () => h(TestPanel, { tag: 'header' }, {
        default: () => [h('button', label.value), h('input')]
      })
    }))
    app.mount(host)
    cleanups.push(() => app.unmount())

    const root = host.firstElementChild as HTMLElement
    expect(root.tagName).toBe('HEADER')
    expect(Array.from(root.children, child => child.tagName)).toEqual(['BUTTON', 'INPUT'])

    label.value = 'second'
    await nextTick()

    expect(root.querySelector('button')?.textContent).toBe('second')
    expect(warnSpy).not.toHaveBeenCalled()
  })
})
