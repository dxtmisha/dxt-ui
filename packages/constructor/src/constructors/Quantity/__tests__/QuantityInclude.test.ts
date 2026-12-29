// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComp, DesignName } from '@dxtmisha/functional'

import { QuantityInclude } from '../QuantityInclude'
import type { QuantityPropsInclude } from '../basicTypes'
import { TestQuantity } from './testComponents'

describe('QuantityInclude', () => {
  const cleanups: (() => void)[] = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('checks static visibility boundaries including numeric 0, empty string, and quantityAttrs', () => {
    expect(QuantityInclude.is(undefined)).toBe(false)
    expect(QuantityInclude.is({})).toBe(false)
    expect(QuantityInclude.is({ quantity: '' })).toBe(false)
    expect(QuantityInclude.is({ quantity: 0 })).toBe(true)
    expect(QuantityInclude.is({ quantity: 2 })).toBe(true)
    expect(QuantityInclude.is({ quantityAttrs: { step: 0.5 } })).toBe(true)
  })

  it('renders embedded Quantity reactively and merges parent extra props with quantityAttrs', async () => {
    const state = reactive<QuantityPropsInclude>({
      quantity: 0,
      quantityAttrs: {
        suffix: 'pcs',
        alwaysOpen: true
      }
    })

    const Host = defineComponent({
      setup() {
        const naming = new DesignName('d1.card')
        const components = new DesignComp({ quantity: TestQuantity }, state)
        const include = new QuantityInclude(state, naming, components, { step: 1 })

        return () => h('div', include.render())
      }
    })

    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp(Host)
    app.mount(host)
    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    expect(host.querySelector('.d1-quantity')).not.toBeNull()
    expect(host.querySelector('.d1-quantity__value')?.textContent).toContain('0')
    expect(host.querySelector('.d1-quantity__suffix')?.textContent).toBe('pcs')

    state.quantity = 3
    await nextTick()
    expect(host.querySelector('.d1-quantity__value')?.textContent).toContain('3')

    state.quantity = undefined
    state.quantityAttrs = undefined
    await nextTick()
    expect(host.querySelector('.d1-quantity')).toBeNull()
  })
})
