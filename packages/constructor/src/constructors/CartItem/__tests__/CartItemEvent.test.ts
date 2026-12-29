// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { CartItemEvent } from '../CartItemEvent'
import type { CartItemProps } from '../props'

describe('CartItemEvent', () => {
  const createEvent = (initialProps: Partial<CartItemProps> = {}) => {
    const props = reactive<CartItemProps>({
      removable: true,
      ...initialProps
    })
    const enabled = new EnabledInclude(props)
    const emits = vi.fn()
    const event = new CartItemEvent(props, () => enabled, emits)

    return { props, emits, event }
  }

  it('emits selection, favorite, quantity and remove events when enabled', () => {
    const { emits, event } = createEvent({ selected: false, favorite: false })

    event.onSelect(true)
    expect(emits).toHaveBeenCalledWith('update:selected', true)
    expect(emits).toHaveBeenCalledWith('select', true)

    event.toggleSelected()
    expect(emits).toHaveBeenCalledWith('select', true)

    event.onFavorite()
    expect(emits).toHaveBeenCalledWith('update:favorite', true)
    expect(emits).toHaveBeenCalledWith('favorite', true)

    event.onQuantityUpdate(3)
    expect(emits).toHaveBeenCalledWith('update:quantity', 3)

    event.onQuantityChange(3, { value: 3, previous: 2, source: 'increment' })
    expect(emits).toHaveBeenCalledWith('quantityChange', 3, { value: 3, previous: 2, source: 'increment' })

    event.onRemove()
    expect(emits).toHaveBeenCalledWith('remove')

    emits.mockClear()
    event.onQuantityRemove()
    expect(emits).toHaveBeenCalledWith('remove')
  })

  it('blocks interactions when disabled, readonly, unavailable or non-removable', () => {
    const { props, emits, event } = createEvent({
      disabled: true,
      removable: true
    })

    event.onSelect(true)
    event.onFavorite()
    event.onRemove()
    expect(emits).not.toHaveBeenCalled()

    props.disabled = false
    props.readonly = true
    event.onSelect(true)
    event.onRemove()
    expect(emits).not.toHaveBeenCalled()

    // Favorite toggle remains allowed in readonly unless disabled
    event.onFavorite()
    expect(emits).toHaveBeenCalledWith('favorite', true)

    emits.mockClear()
    props.readonly = false
    props.unavailable = true
    event.onSelect(true)
    expect(emits).not.toHaveBeenCalled()

    // Removing an unavailable item stays allowed
    event.onRemove()
    expect(emits).toHaveBeenCalledWith('remove')

    emits.mockClear()
    props.removable = false
    event.onRemove()
    expect(emits).not.toHaveBeenCalled()
  })

  it('delegates focusQuantity to the mounted QuantityExpose instance', () => {
    const { event } = createEvent()
    const focus = vi.fn()

    event.focusQuantity()
    event.quantityElement.value = { focus } as never
    event.focusQuantity()

    expect(focus).toHaveBeenCalledTimes(1)
  })
})
