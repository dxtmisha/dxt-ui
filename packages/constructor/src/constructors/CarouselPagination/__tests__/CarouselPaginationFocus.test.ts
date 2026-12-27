// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive, ref } from 'vue'

import { CarouselPaginationFocus } from '../CarouselPaginationFocus'
import { CarouselPaginationSelected } from '../CarouselPaginationSelected'
import type { CarouselPaginationProps } from '../props'

describe('CarouselPaginationFocus', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
    document.body.innerHTML = ''
  })

  const createInstance = (customProps: Partial<CarouselPaginationProps> = {}) => {
    const props = reactive<CarouselPaginationProps>({
      count: 5,
      selected: 1,
      ...customProps
    })

    const selected = new CarouselPaginationSelected(props)
    const selectedGetter = vi.fn(() => selected)
    const element = ref<HTMLDivElement>()

    const instance = new CarouselPaginationFocus(
      props,
      element,
      selectedGetter
    )

    return { instance, props, selected, selectedGetter, element }
  }

  describe('Static predicate and focusable eligibility', () => {
    it.each([
      ['bullet', true, true],
      ['dot', true, true],
      ['line', true, true],
      ['fraction', true, false],
      ['progressbar', true, false],
      ['bullet', false, false],
      ['dot', false, false],
      ['line', false, false],
      [undefined, undefined, true],
      [undefined, false, false]
    ] as const)('should evaluate static is(%s, control=%s) as %s', (type, control, expected) => {
      expect(CarouselPaginationFocus.is({ type, control })).toBe(expected)
    })

    it('should evaluate static is(undefined) as true', () => {
      const result = CarouselPaginationFocus.is(undefined)
      expectTypeOf(result).toEqualTypeOf<boolean>()
      expect(result).toBe(true)
    })

    it('should not invoke selected getter eagerly in constructor', () => {
      const { selectedGetter } = createInstance()
      expect(selectedGetter).not.toHaveBeenCalled()
    })

    it('should return onKeydown bind when focusable and empty object otherwise', () => {
      const { instance } = createInstance({ type: 'bullet', control: true })
      expect(instance.binds).toHaveProperty('onKeydown')
      expect(instance.binds).not.toHaveProperty('tabindex')
      expect(instance.binds).not.toHaveProperty('onFocus')
      expect(instance.binds).not.toHaveProperty('onBlur')

      const { instance: disabledControl } = createInstance({ control: false })
      expect(disabledControl.binds).toEqual({})

      const { instance: fraction } = createInstance({ control: true, type: 'fraction' })
      expect(fraction.binds).toEqual({})

      const { instance: progressbar } = createInstance({ control: true, type: 'progressbar' })
      expect(progressbar.binds).toEqual({})
    })
  })

  describe('Keyboard navigation and boundary clamping', () => {
    it('should navigate next/previous by active axis and ignore perpendicular arrow keys', () => {
      const { instance, props, selected } = createInstance({ control: true, selected: 2, count: 5, vertical: false })
      const onKeydown = instance.binds.onKeydown as (event: KeyboardEvent) => void

      const eventRight = new KeyboardEvent('keydown', { key: 'ArrowRight' })
      const preventDefaultRight = vi.spyOn(eventRight, 'preventDefault')
      onKeydown(eventRight)
      expect(preventDefaultRight).toHaveBeenCalledTimes(1)
      expect(selected.get()).toBe(3)

      const eventLeft = new KeyboardEvent('keydown', { key: 'ArrowLeft' })
      const preventDefaultLeft = vi.spyOn(eventLeft, 'preventDefault')
      onKeydown(eventLeft)
      expect(preventDefaultLeft).toHaveBeenCalledTimes(1)
      expect(selected.get()).toBe(2)

      // Horizontal pagination must NOT hijack ArrowUp/ArrowDown
      const eventDown = new KeyboardEvent('keydown', { key: 'ArrowDown' })
      const preventDefaultDown = vi.spyOn(eventDown, 'preventDefault')
      onKeydown(eventDown)
      expect(preventDefaultDown).not.toHaveBeenCalled()
      expect(selected.get()).toBe(2)

      // Vertical pagination handles ArrowDown/ArrowUp and ignores ArrowLeft/ArrowRight
      props.vertical = true
      const verticalDown = new KeyboardEvent('keydown', { key: 'ArrowDown' })
      const preventVerticalDown = vi.spyOn(verticalDown, 'preventDefault')
      onKeydown(verticalDown)
      expect(preventVerticalDown).toHaveBeenCalledTimes(1)
      expect(selected.get()).toBe(3)

      const verticalUp = new KeyboardEvent('keydown', { key: 'ArrowUp' })
      const preventVerticalUp = vi.spyOn(verticalUp, 'preventDefault')
      onKeydown(verticalUp)
      expect(preventVerticalUp).toHaveBeenCalledTimes(1)
      expect(selected.get()).toBe(2)

      const verticalRight = new KeyboardEvent('keydown', { key: 'ArrowRight' })
      const preventVerticalRight = vi.spyOn(verticalRight, 'preventDefault')
      onKeydown(verticalRight)
      expect(preventVerticalRight).not.toHaveBeenCalled()
      expect(selected.get()).toBe(2)
    })

    it('should not exceed min/max boundaries on repeated navigation', () => {
      const { instance, selected } = createInstance({ control: true, selected: 1, count: 3 })
      const onKeydown = instance.binds.onKeydown as (event: KeyboardEvent) => void

      onKeydown(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
      expect(selected.get()).toBe(1)

      onKeydown(new KeyboardEvent('keydown', { key: 'End' }))
      expect(selected.get()).toBe(3)

      onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      expect(selected.get()).toBe(3)

      onKeydown(new KeyboardEvent('keydown', { key: 'Home' }))
      expect(selected.get()).toBe(1)
    })

    it('should ignore unrelated keys without calling preventDefault', () => {
      const { instance, selected } = createInstance({ control: true, selected: 2, count: 5 })
      const onKeydown = instance.binds.onKeydown as (event: KeyboardEvent) => void

      const eventTab = new KeyboardEvent('keydown', { key: 'Tab' })
      const preventDefaultTab = vi.spyOn(eventTab, 'preventDefault')
      onKeydown(eventTab)

      expect(preventDefaultTab).not.toHaveBeenCalled()
      expect(selected.get()).toBe(2)
    })

    it('should ignore keydown events during IME composition (isComposing = true)', () => {
      const { instance, selected } = createInstance({ control: true, selected: 2, count: 5 })
      const onKeydown = instance.binds.onKeydown as (event: KeyboardEvent) => void

      const event = new KeyboardEvent('keydown', { key: 'ArrowRight', isComposing: true })
      const preventDefaultSpy = vi.spyOn(event, 'preventDefault')
      onKeydown(event)

      expect(preventDefaultSpy).not.toHaveBeenCalled()
      expect(selected.get()).toBe(2)
    })

    it('should reverse ArrowRight and ArrowLeft navigation in RTL containers', () => {
      const { instance, selected, element } = createInstance({ control: true, selected: 2, count: 5 })
      const onKeydown = instance.binds.onKeydown as (event: KeyboardEvent) => void

      const container = document.createElement('div')
      container.setAttribute('dir', 'rtl')
      container.style.direction = 'rtl'
      document.body.appendChild(container)
      element.value = container

      onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      expect(selected.get()).toBe(1)

      onKeydown(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
      expect(selected.get()).toBe(2)
    })

    it('should safely no-op navigation when count is 0 or focusability is dynamically disabled', () => {
      const { instance: emptyInstance, selected: emptySelected } = createInstance({ control: true, count: 0 })
      const emptyKeydown = emptyInstance.binds.onKeydown as (event: KeyboardEvent) => void
      const setSpy = vi.spyOn(emptySelected, 'set')

      emptyKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      emptyKeydown(new KeyboardEvent('keydown', { key: 'Home' }))
      emptyKeydown(new KeyboardEvent('keydown', { key: 'End' }))
      expect(setSpy).not.toHaveBeenCalled()

      const { instance, props, selected } = createInstance({ control: true, type: 'bullet', selected: 2, count: 5 })
      const cachedKeydown = instance.binds.onKeydown as (event: KeyboardEvent) => void

      props.type = 'fraction'
      cachedKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      expect(selected.get()).toBe(2)

      props.type = 'bullet'
      props.control = false
      cachedKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      expect(selected.get()).toBe(2)
    })

    it('should keep selection at 1 when count is 1 across arrow, Home, and End keys', () => {
      const { instance, selected } = createInstance({ control: true, selected: 1, count: 1 })
      const onKeydown = instance.binds.onKeydown as (event: KeyboardEvent) => void

      onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      expect(selected.get()).toBe(1)

      onKeydown(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
      expect(selected.get()).toBe(1)

      onKeydown(new KeyboardEvent('keydown', { key: 'End' }))
      expect(selected.get()).toBe(1)

      onKeydown(new KeyboardEvent('keydown', { key: 'Home' }))
      expect(selected.get()).toBe(1)
    })

    it('should isolate navigation state between separate instances', () => {
      const first = createInstance({ control: true, selected: 1, count: 5 })
      const second = createInstance({ control: true, selected: 4, count: 5 })

      const firstKeydown = first.instance.binds.onKeydown as (event: KeyboardEvent) => void
      firstKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))

      expect(first.selected.get()).toBe(2)
      expect(second.selected.get()).toBe(4)
    })
  })

  describe('DOM focus delegation', () => {
    it('should move DOM focus to the target button by data-value selector', () => {
      vi.useFakeTimers()
      const { instance, element } = createInstance({ control: true, selected: 1, count: 3 })
      const onKeydown = instance.binds.onKeydown as (event: KeyboardEvent) => void

      const container = document.createElement('div')
      const button1 = document.createElement('button')
      button1.setAttribute('data-value', '1')
      const button2 = document.createElement('button')
      button2.setAttribute('data-value', '2')
      container.appendChild(button1)
      container.appendChild(button2)
      document.body.appendChild(container)

      element.value = container

      const focusSpy = vi.spyOn(button2, 'focus')
      onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))

      vi.runAllTimers()
      expect(focusSpy).toHaveBeenCalledTimes(1)
    })

    it('should handle missing container element gracefully without throwing', () => {
      vi.useFakeTimers()
      const { instance } = createInstance({ control: true, selected: 1, count: 3 })
      const onKeydown = instance.binds.onKeydown as (event: KeyboardEvent) => void

      expect(() => {
        onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
        vi.runAllTimers()
      }).not.toThrow()
    })

    it('should cancel pending focus frame when onUnmounted is invoked before animation frame executes', () => {
      vi.useFakeTimers()
      const { instance, element } = createInstance({ control: true, selected: 1, count: 3 })
      const onKeydown = instance.binds.onKeydown as (event: KeyboardEvent) => void

      const container = document.createElement('div')
      const button2 = document.createElement('button')
      button2.setAttribute('data-value', '2')
      container.appendChild(button2)
      document.body.appendChild(container)
      element.value = container

      const focusSpy = vi.spyOn(button2, 'focus')
      onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
      instance.onUnmounted()

      vi.runAllTimers()
      expect(focusSpy).not.toHaveBeenCalled()
    })
  })
})
