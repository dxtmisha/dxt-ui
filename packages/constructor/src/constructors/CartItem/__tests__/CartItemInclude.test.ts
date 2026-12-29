// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { CartItemInclude } from '../CartItemInclude'

describe('CartItemInclude', () => {
  it('detects CartItem presence from cartItemAttrs', () => {
    expect(CartItemInclude.is(undefined)).toBe(false)
    expect(CartItemInclude.is({})).toBe(false)
    expect(CartItemInclude.is({ cartItemAttrs: { label: 'Milk' } })).toBe(true)
  })

  it('renders embedded CartItem when cartItem component is registered', () => {
    const naming = new DesignName('d1.cart')
    const MockCartItem = defineComponent({ name: 'MockCartItem', setup: () => () => null })
    const components = new DesignComponents({ cartItem: MockCartItem })
    const props = reactive({ cartItemAttrs: { label: 'Bread', price: 95 } })

    const include = new CartItemInclude(props, naming, components)
    expect(include.is).toBe(true)

    const rendered = include.render()
    expect(rendered).toHaveLength(1)
    expect(rendered[0]?.props).toMatchObject({
      label: 'Bread',
      price: 95
    })
  })
})
