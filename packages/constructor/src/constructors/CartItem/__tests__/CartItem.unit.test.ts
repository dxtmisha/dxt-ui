// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { CartItem } from '../CartItem'
import type { CartItemProps } from '../props'

describe('CartItem (Unit)', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  const createOrchestrator = (initialProps: Partial<CartItemProps> = {}) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<CartItemProps>({
      divider: true,
      removable: true,
      iconDelete: 'delete',
      iconFavorite: 'favorite_border',
      iconFavoriteActive: 'favorite',
      ...initialProps
    })
    const element = ref<HTMLDivElement | undefined>(undefined)
    const naming = new DesignName('d1.cartItem')
    const emits = vi.fn()

    const instance = scope.run(() => new CartItem(
      props,
      element,
      naming,
      undefined,
      undefined,
      emits
    ))!

    return { props, element, naming, emits, instance }
  }

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
  })

  it('lazily instantiates optional image, price and skeleton dependencies', () => {
    const { props, instance } = createOrchestrator({ label: 'Milk' })

    expect(instance.hasInstance('image')).toBe(false)
    expect(instance.hasInstance('price')).toBe(false)
    expect(instance.hasInstance('skeleton')).toBe(false)

    expect(instance.callInstance('image', item => item.render(), [])).toEqual([])
    expect(instance.callInstance('price', item => item.render(), [])).toEqual([])
    expect(instance.hasInstance('image')).toBe(false)
    expect(instance.hasInstance('price')).toBe(false)

    props.isSkeleton = true
    expect(instance.callInstance('skeleton', item => item.classes, {})).toBeDefined()
    expect(instance.hasInstance('skeleton')).toBe(true)
  })

  it('computes ARIA, status fallback, static quantity text and button/checkbox bindings', () => {
    const { props, instance } = createOrchestrator({
      label: 'Organic Milk',
      quantity: 2,
      unit: 'pcs',
      language: 'en-US',
      selectable: true,
      favoriteShow: true,
      favorite: false
    })

    expect(instance.aria['aria-labelledby']).toBe(instance.titleId)
    expect(instance.binds['data-divider']).toBe('active')
    expect(instance.isQuantityInteractive()).toBe(true)
    expect(instance.isQuantityStatic()).toBe(false)
    expect(instance.getQuantityStaticText()).toBe('× 2 pcs')
    expect(instance.getStatusText()).toBeUndefined()

    expect(instance.getCheckboxBinds().inputAttrs).toMatchObject({
      'aria-label': 'Select item: Organic Milk'
    })
    expect(instance.getButtonFavoriteBinds()).toMatchObject({
      'icon': 'favorite_border',
      'aria-pressed': 'false',
      'selected': false
    })
    expect(instance.getButtonRemoveBinds()).toMatchObject({
      icon: 'delete',
      ariaLabel: 'Delete'
    })

    props.favorite = true
    expect(instance.getButtonFavoriteBinds()).toMatchObject({
      'icon': 'favorite',
      'aria-pressed': 'true',
      'selected': true
    })

    props.readonly = true
    expect(instance.isQuantityInteractive()).toBe(false)
    expect(instance.isQuantityStatic()).toBe(true)
    expect(instance.isRemovable()).toBe(false)

    props.readonly = false
    props.unavailable = true
    expect(instance.getStatusText()).toBe('Unavailable')
    expect(instance.isQuantityInteractive()).toBe(false)
    expect(instance.isQuantityStatic()).toBe(false)
    expect(instance.getCheckboxBinds().disabled).toBe(true)

    props.status = 'Out of stock until Friday'
    expect(instance.getStatusText()).toBe('Out of stock until Friday')
  })
})
