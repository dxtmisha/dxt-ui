// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, effectScope, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import type { InputAddressPropsInclude } from '../basicTypes'
import { InputAddressInclude } from '../InputAddressInclude'

const MockInputAddress = defineComponent({
  name: 'MockInputAddress',
  setup(_, { attrs }) {
    return () => h('div', { class: 'mock-input-address', ...attrs })
  }
})

describe('InputAddressInclude', () => {
  it('reports is=false when inputAddress component is not registered and is=true when registered', () => {
    const scope = effectScope()
    const props = reactive<InputAddressPropsInclude>({})

    let unregistered!: InputAddressInclude
    let registered!: InputAddressInclude

    scope.run(() => {
      unregistered = new InputAddressInclude(
        props,
        new DesignName('d1.checkout'),
        new DesignComponents({})
      )
      registered = new InputAddressInclude(
        props,
        new DesignName('d1.checkout'),
        new DesignComponents({ inputAddress: MockInputAddress })
      )
    })

    expect(unregistered.is).toBe(false)
    expect(unregistered.render()).toEqual([])
    expect(registered.is).toBe(true)
    expect(registered.render()).toHaveLength(1)

    scope.stop()
  })

  it('merges extra bindings, inputAddressAttrs, and BEM subclass name reactively', () => {
    const scope = effectScope()
    const props = reactive<InputAddressPropsInclude>({
      inputAddressAttrs: {
        showGeolocation: true,
        city: 'Da Nang',
        class: 'custom-address'
      }
    })

    let include!: InputAddressInclude

    scope.run(() => {
      include = new InputAddressInclude(
        props,
        new DesignName('d1.checkout'),
        new DesignComponents({ inputAddress: MockInputAddress }),
        () => ({ country: 'Vietnam', showGeolocation: false })
      )
    })

    expect(include.binds.value.country).toBe('Vietnam')
    expect(include.binds.value.city).toBe('Da Nang')
    expect(include.binds.value.showGeolocation).toBe(true)
    expect(String(include.binds.value.class)).toContain('d1-checkout__inputAddress')
    expect(String(include.binds.value.class)).toContain('custom-address')

    props.inputAddressAttrs = { city: 'Hanoi' }
    expect(include.binds.value.city).toBe('Hanoi')

    scope.stop()
  })
})
