// @vitest-environment jsdom
import { describe, expect, expectTypeOf, it } from 'vitest'
import { SliderFocusType } from '../basicTypes'
import { SliderFocus } from '../SliderFocus'

describe('SliderFocus', () => {
  it('should initialize with max focus type by default', () => {
    const focus = new SliderFocus()

    expect(focus.get()).toBe(SliderFocusType.max)
    expect(focus.isMax()).toBe(true)
    expect(focus.isMin()).toBe(false)
  })

  it('should return the exact SliderFocusType type from get()', () => {
    const focus = new SliderFocus()

    expectTypeOf(focus.get()).toEqualTypeOf<SliderFocusType>()
  })

  it('should update focus type when set is called', () => {
    const focus = new SliderFocus()

    focus.set(SliderFocusType.min)

    expect(focus.get()).toBe(SliderFocusType.min)
    expect(focus.isMin()).toBe(true)
    expect(focus.isMax()).toBe(false)

    focus.set(SliderFocusType.max)

    expect(focus.get()).toBe(SliderFocusType.max)
    expect(focus.isMax()).toBe(true)
    expect(focus.isMin()).toBe(false)
  })

  it('should keep the reactive value ref synchronized with get() and set()', () => {
    const focus = new SliderFocus()

    expect(focus.value.value).toBe(SliderFocusType.max)

    focus.set(SliderFocusType.min)

    expect(focus.value.value).toBe(SliderFocusType.min)

    focus.value.value = SliderFocusType.max

    expect(focus.get()).toBe(SliderFocusType.max)
  })

  it('should keep state isolated between separate instances', () => {
    const focusA = new SliderFocus()
    const focusB = new SliderFocus()

    focusA.set(SliderFocusType.min)

    expect(focusA.isMin()).toBe(true)
    expect(focusB.isMax()).toBe(true)
  })
})
