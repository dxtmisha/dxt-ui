// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import { TestQuantity } from './testComponents'
import type { QuantityExpose } from '../types'

describe('QuantityDesign', () => {
  const cleanups: (() => void)[] = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('initializes root ref, BEM classes, and exposed control API', async () => {
    const host = document.createElement('div')
    document.body.append(host)
    const exposed = ref<QuantityExpose & { elementHtml?: HTMLDivElement }>()

    const app = createApp({
      render: () => h(TestQuantity, {
        ref: exposed,
        value: 0,
        step: 1,
        max: 3,
        block: true
      })
    })

    app.mount(host)
    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    expect(exposed.value).toBeDefined()
    expect(exposed.value?.getValue()).toBe(0)
    expect(host.querySelector('.d1-quantity--block')).not.toBeNull()
    expect(host.querySelector('.d1-quantity--collapsed')).not.toBeNull()
    expect(host.querySelector('.d1-quantity__add')).not.toBeNull()

    expect(exposed.value?.add()).toBe(1)
    await nextTick()

    expect(host.querySelector('.d1-quantity--active')).not.toBeNull()
    expect(host.querySelector('.d1-quantity--remove')).not.toBeNull()
    expect(host.querySelector('.d1-quantity__decrement')).not.toBeNull()
    expect(host.querySelector('.d1-quantity__value')).not.toBeNull()
    expect(host.querySelector('.d1-quantity__increment')).not.toBeNull()

    expect(exposed.value?.increment()).toBe(2)
    await nextTick()
    expect(host.querySelector('.d1-quantity--remove')).toBeNull()

    expect(exposed.value?.setValue(3)).toBe(3)
    await nextTick()
    expect(exposed.value?.getValue()).toBe(3)

    expect(exposed.value?.decrement()).toBe(2)
    expect(exposed.value?.remove()).toBe(0)
    await nextTick()
    expect(host.querySelector('.d1-quantity__add')).not.toBeNull()

    exposed.value?.focus()
    expect(document.activeElement).toBe(host.querySelector('.d1-quantity__add'))
  })
})
