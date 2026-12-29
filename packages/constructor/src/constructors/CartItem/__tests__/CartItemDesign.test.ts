// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref, unref } from 'vue'

import { CartItemDesign } from '../CartItemDesign'
import type { CartItemExpose } from '../types'

describe('CartItemDesign', () => {
  it('initializes classes, expose methods and root elementHtml ref', async () => {
    const exposedRef = ref<CartItemExpose>()
    const host = document.createElement('div')
    document.body.append(host)

    const Harness = defineComponent({
      setup(_, { expose }) {
        const design = new CartItemDesign('d1.cartItem', { label: 'Milk', tag: 'article' })
        expose(design.expose())
        return design.render()
      }
    })

    const app = createApp({
      render: () => h(Harness, { ref: exposedRef })
    })
    app.mount(host)
    await nextTick()

    expect(host.firstElementChild?.tagName).toBe('ARTICLE')
    expect(unref(exposedRef.value?.elementHtml)).toBe(host.firstElementChild)
    expect(typeof exposedRef.value?.focusQuantity).toBe('function')
    expect(typeof exposedRef.value?.remove).toBe('function')
    expect(typeof exposedRef.value?.toggleFavorite).toBe('function')
    expect(typeof exposedRef.value?.toggleSelected).toBe('function')

    app.unmount()
    host.remove()
  })
})
