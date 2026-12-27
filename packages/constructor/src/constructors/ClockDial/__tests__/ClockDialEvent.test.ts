// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import { type ConstrEmit, DesignName } from '@dxtmisha/functional'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import type { ClockDialMarkItem } from '../basicTypes'
import { ClockDialControl } from '../ClockDialControl'
import { ClockDialEmit } from '../ClockDialEmit'
import { ClockDialEvent } from '../ClockDialEvent'
import { ClockDialList } from '../ClockDialList'
import { ClockDialSelect } from '../ClockDialSelect'
import { ClockDialValue } from '../ClockDialValue'
import type { ClockDialProps } from '../props'
import type { ClockDialEmits } from '../types'

describe('ClockDialEvent', () => {
  const activeEventManagers: ClockDialEvent[] = []

  afterEach(() => {
    activeEventManagers.splice(0).forEach(manager => manager.onUnmounted())
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  const createClockDialEvent = (
    props: ClockDialProps = { type: '12' },
    initialValue: number = 2
  ) => {
    const emitsSpy = vi.fn()
    const emits = emitsSpy as unknown as ConstrEmit<ClockDialEmits>
    const enabled = new EnabledInclude(props)
    const list = new ClockDialList(props, new DesignName('d.clock-dial'))
    const model = new ModelValueInclude<number>('value', emits, undefined, ref(initialValue))
    const select = new ClockDialSelect(props, () => enabled, () => list, () => model)
    const valueItem = new ClockDialValue(props, () => model)
    const emitsItem = new ClockDialEmit(props, () => list, () => valueItem, emits)
    const control = new ClockDialControl(
      props,
      () => emitsItem,
      () => enabled,
      () => list,
      () => valueItem
    )
    const element = ref<HTMLElement | undefined>(document.createElement('div'))
    const eventManager = new ClockDialEvent(
      props,
      element,
      () => control,
      () => emitsItem,
      () => enabled,
      () => list,
      () => model,
      () => select
    )

    activeEventManagers.push(eventManager)

    return { eventManager, model, select, control, emitsSpy, enabled, element, list }
  }

  describe('Static predicate and TypeScript contracts', () => {
    it('evaluates ClockDialEvent.is based on clock prop', () => {
      expect(ClockDialEvent.is()).toBe(true)
      expect(ClockDialEvent.is({ clock: false })).toBe(true)
      expect(ClockDialEvent.is({ clock: true })).toBe(false)
    })

    it('exposes accurate TypeScript return types for static and public handlers', () => {
      const { eventManager } = createClockDialEvent()

      expectTypeOf(ClockDialEvent.is({ clock: false })).toEqualTypeOf<boolean>()
      expectTypeOf(eventManager.onUnmounted()).toEqualTypeOf<void>()
      expectTypeOf(eventManager.onClick(new MouseEvent('click'))).toEqualTypeOf<void>()
      expectTypeOf(eventManager.onKeydown(new KeyboardEvent('keydown'))).toEqualTypeOf<void>()
      expectTypeOf(eventManager.onStart(new MouseEvent('mousedown'))).toEqualTypeOf<void>()
    })
  })

  describe('Click handling (onClick)', () => {
    it('updates value, focuses root element, and emits input/change for valid enabled mark including nested child', () => {
      const { eventManager, model, emitsSpy, element } = createClockDialEvent()
      const focusSpy = vi.spyOn(element.value!, 'focus')
      const markElement = document.createElement('span')
      markElement.dataset.value = '7'
      const innerLabel = document.createElement('span')
      markElement.appendChild(innerLabel)

      eventManager.onClick({ target: innerLabel } as unknown as MouseEvent)

      expect(focusSpy).toHaveBeenCalledTimes(1)
      expect(model.get()).toBe(7)
      expect(emitsSpy).toHaveBeenCalledWith('input', expect.anything(), 7)
      expect(emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 7)
    })

    it('treats data-value="0" as a valid numeric mark in 24-hour and minute modes', () => {
      const minuteCase = createClockDialEvent({ type: 'minute' }, 15)
      const zeroTarget = document.createElement('span')
      zeroTarget.dataset.value = '0'

      minuteCase.eventManager.onClick({ target: zeroTarget } as unknown as MouseEvent)

      expect(minuteCase.model.get()).toBe(0)
      expect(minuteCase.emitsSpy).toHaveBeenCalledWith('input', expect.anything(), 0)
      expect(minuteCase.emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 0)
    })

    it('safely handles non-Element targets (e.g. Text node or null) without throwing', () => {
      const { eventManager, model, emitsSpy } = createClockDialEvent({ type: '12' }, 4)
      const textNode = document.createTextNode('07')

      expect(() => eventManager.onClick({ target: textNode } as unknown as MouseEvent)).not.toThrow()
      expect(() => eventManager.onClick({ target: null } as unknown as MouseEvent)).not.toThrow()
      expect(model.get()).toBe(4)
      expect(emitsSpy).not.toHaveBeenCalled()
    })

    it('rejects empty data-value, whitespace, NaN, out-of-range, disabled marks, disabled/readonly props, and clock mode', () => {
      const { eventManager, model, emitsSpy } = createClockDialEvent({ type: '12', min: 3, max: 10 }, 5)

      const emptyTarget = document.createElement('span')
      emptyTarget.dataset.value = ''
      eventManager.onClick({ target: emptyTarget } as unknown as MouseEvent)

      const whitespaceTarget = document.createElement('span')
      whitespaceTarget.dataset.value = '   '
      eventManager.onClick({ target: whitespaceTarget } as unknown as MouseEvent)

      const disabledMarkTarget = document.createElement('span')
      disabledMarkTarget.dataset.value = '1'
      eventManager.onClick({ target: disabledMarkTarget } as unknown as MouseEvent)

      const invalidTarget = document.createElement('span')
      invalidTarget.dataset.value = 'abc'
      eventManager.onClick({ target: invalidTarget } as unknown as MouseEvent)

      expect(model.get()).toBe(5)
      expect(emitsSpy).not.toHaveBeenCalled()

      const disabledClock = createClockDialEvent({ type: '12', disabled: true }, 2)
      const validTarget = document.createElement('span')
      validTarget.dataset.value = '7'
      disabledClock.eventManager.onClick({ target: validTarget } as unknown as MouseEvent)
      expect(disabledClock.model.get()).toBe(2)
      expect(disabledClock.emitsSpy).not.toHaveBeenCalled()

      const readonlyClock = createClockDialEvent({ type: '12', readonly: true }, 2)
      readonlyClock.eventManager.onClick({ target: validTarget } as unknown as MouseEvent)
      expect(readonlyClock.model.get()).toBe(2)
      expect(readonlyClock.emitsSpy).not.toHaveBeenCalled()

      const displayClock = createClockDialEvent({ type: '12', clock: true }, 2)
      displayClock.eventManager.onClick({ target: validTarget } as unknown as MouseEvent)
      expect(displayClock.model.get()).toBe(2)
    })
  })

  describe('Keyboard navigation and IME composition guard (onKeydown)', () => {
    it('handles ArrowRight, ArrowUp, ArrowLeft, ArrowDown, Home, and End', () => {
      const { eventManager, model } = createClockDialEvent({ type: '12' }, 2)
      const preventDefault = vi.fn()

      eventManager.onKeydown({ key: 'ArrowRight', preventDefault } as unknown as KeyboardEvent)
      expect(model.get()).toBe(3)

      eventManager.onKeydown({ key: 'ArrowUp', preventDefault } as unknown as KeyboardEvent)
      expect(model.get()).toBe(4)

      eventManager.onKeydown({ key: 'ArrowLeft', preventDefault } as unknown as KeyboardEvent)
      expect(model.get()).toBe(3)

      eventManager.onKeydown({ key: 'ArrowDown', preventDefault } as unknown as KeyboardEvent)
      expect(model.get()).toBe(2)

      eventManager.onKeydown({ key: 'Home', preventDefault } as unknown as KeyboardEvent)
      expect(model.get()).toBe(1)

      eventManager.onKeydown({ key: 'End', preventDefault } as unknown as KeyboardEvent)
      expect(model.get()).toBe(12)

      expect(preventDefault).toHaveBeenCalledTimes(6)
    })

    it('ignores keydown events during IME composition (isComposing: true)', () => {
      const { eventManager, model } = createClockDialEvent({ type: '12' }, 2)
      const preventDefault = vi.fn()

      eventManager.onKeydown({
        key: 'ArrowRight',
        isComposing: true,
        preventDefault
      } as unknown as KeyboardEvent)

      expect(preventDefault).not.toHaveBeenCalled()
      expect(model.get()).toBe(2)
    })

    it('ignores unrelated keys, disabled/readonly states, and clock mode', () => {
      const { eventManager, model } = createClockDialEvent({ type: '12' }, 2)
      const preventDefault = vi.fn()

      eventManager.onKeydown({ key: 'Tab', preventDefault } as unknown as KeyboardEvent)
      expect(preventDefault).not.toHaveBeenCalled()
      expect(model.get()).toBe(2)

      const readonlyCase = createClockDialEvent({ type: '12', readonly: true }, 2)
      readonlyCase.eventManager.onKeydown({ key: 'ArrowRight', preventDefault } as unknown as KeyboardEvent)
      expect(readonlyCase.model.get()).toBe(2)

      const clockCase = createClockDialEvent({ type: '12', clock: true }, 2)
      clockCase.eventManager.onKeydown({ key: 'ArrowRight', preventDefault } as unknown as KeyboardEvent)
      expect(clockCase.model.get()).toBe(2)
    })
  })

  describe('Drag tracking, touch gestures, cancellation, and unmount cleanup (onStart)', () => {
    const sampleMark: ClockDialMarkItem = {
      name: '05',
      rotate: '150deg',
      section: false,
      style: {},
      value: 5,
      disabled: false
    }

    it('tracks pointer move during drag and emits change on mouseup', () => {
      vi.useFakeTimers()
      const { eventManager, select, emitsSpy } = createClockDialEvent()
      const removeListenerSpy = vi.spyOn(window, 'removeEventListener')
      vi.spyOn(select, 'selectByCoordinates').mockReturnValue(sampleMark)

      const preventDefault = vi.fn()
      eventManager.onStart({
        button: 0,
        clientX: 100,
        clientY: 100,
        preventDefault
      } as unknown as MouseEvent)

      expect(preventDefault).toHaveBeenCalledTimes(1)
      expect(select.selectByCoordinates).toHaveBeenCalledWith(100, 100)
      expect(emitsSpy).toHaveBeenCalledWith('input', expect.anything(), 2)

      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 120, clientY: 120 }))
      expect(select.selectByCoordinates).toHaveBeenCalledTimes(1)

      vi.advanceTimersByTime(16)
      expect(select.selectByCoordinates).toHaveBeenCalledWith(120, 120)

      window.dispatchEvent(new MouseEvent('mouseup'))
      expect(emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 2)
      expect(removeListenerSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))
      expect(removeListenerSpy).toHaveBeenCalledWith('pointercancel', expect.any(Function))
      expect(removeListenerSpy).toHaveBeenCalledWith('blur', expect.any(Function))
    })

    it('coalesces multiple pointer moves per animation frame and flushes pending coordinates on mouseup', () => {
      vi.useFakeTimers()
      const { eventManager, select, emitsSpy } = createClockDialEvent()
      const selectSpy = vi.spyOn(select, 'selectByCoordinates').mockReturnValue(sampleMark)

      eventManager.onStart({
        button: 0,
        clientX: 100,
        clientY: 100,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)

      expect(selectSpy).toHaveBeenCalledTimes(1)

      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 110, clientY: 110 }))
      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 140, clientY: 140 }))
      expect(selectSpy).toHaveBeenCalledTimes(1)

      window.dispatchEvent(new MouseEvent('mouseup'))
      expect(selectSpy).toHaveBeenCalledTimes(2)
      expect(selectSpy).toHaveBeenLastCalledWith(140, 140)
      expect(emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 2)
    })

    it('tracks touchstart/touchmove and ends cleanly on touchend and touchcancel', () => {
      const { eventManager, select, emitsSpy } = createClockDialEvent()
      vi.spyOn(select, 'selectByCoordinates').mockReturnValue(sampleMark)
      const preventDefault = vi.fn()

      eventManager.onStart({
        cancelable: false,
        touches: [{ clientX: 40, clientY: 60 }],
        preventDefault
      } as unknown as TouchEvent)

      expect(preventDefault).not.toHaveBeenCalled()
      expect(select.selectByCoordinates).toHaveBeenCalledWith(40, 60)

      const cancelableTouchMove = new Event('touchmove', { cancelable: true })
      Object.defineProperty(cancelableTouchMove, 'touches', {
        value: [{ clientX: 55, clientY: 75 }]
      })
      const touchMovePreventDefaultSpy = vi.spyOn(cancelableTouchMove, 'preventDefault')
      window.dispatchEvent(cancelableTouchMove)
      expect(touchMovePreventDefaultSpy).toHaveBeenCalledTimes(1)

      const nonCancelableTouchMove = new Event('touchmove', { cancelable: false })
      Object.defineProperty(nonCancelableTouchMove, 'touches', {
        value: [{ clientX: 65, clientY: 85 }]
      })
      const nonCancelablePreventDefaultSpy = vi.spyOn(nonCancelableTouchMove, 'preventDefault')
      window.dispatchEvent(nonCancelableTouchMove)
      expect(nonCancelablePreventDefaultSpy).not.toHaveBeenCalled()

      window.dispatchEvent(new Event('touchcancel'))
      expect(emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 2)
    })

    it('cleans up previous listeners and preserves isChanged if onStart is re-entered while already dragging', () => {
      const { eventManager, select, emitsSpy } = createClockDialEvent()
      const removeListenerSpy = vi.spyOn(window, 'removeEventListener')
      vi.spyOn(select, 'selectByCoordinates')
        .mockReturnValueOnce(sampleMark)
        .mockReturnValueOnce(null)

      eventManager.onStart({
        button: 0,
        clientX: 50,
        clientY: 50,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)

      expect(removeListenerSpy).not.toHaveBeenCalled()

      eventManager.onStart({
        button: 0,
        clientX: 60,
        clientY: 60,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)

      expect(removeListenerSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))

      window.dispatchEvent(new MouseEvent('mouseup'))
      expect(emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 2)
    })

    it('does not attach window listeners if an input handler synchronously unmounts during onStart', () => {
      const { eventManager, select, emitsSpy } = createClockDialEvent()
      const addListenerSpy = vi.spyOn(window, 'addEventListener')
      vi.spyOn(select, 'selectByCoordinates').mockReturnValue(sampleMark)

      emitsSpy.mockImplementation((eventName: string) => {
        if (eventName === 'input') {
          eventManager.onUnmounted()
        }
      })

      eventManager.onStart({
        button: 0,
        clientX: 50,
        clientY: 50,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)

      expect(addListenerSpy).not.toHaveBeenCalled()
    })

    it('does not emit change when drag finishes without any value modification', () => {
      const { eventManager, select, emitsSpy } = createClockDialEvent()
      vi.spyOn(select, 'selectByCoordinates').mockReturnValue(null)

      eventManager.onStart({
        button: 0,
        clientX: 50,
        clientY: 50,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)

      window.dispatchEvent(new MouseEvent('mouseup'))

      expect(emitsSpy).not.toHaveBeenCalledWith('input', expect.anything(), expect.anything())
      expect(emitsSpy).not.toHaveBeenCalledWith('change', expect.anything(), expect.anything())
    })

    it('falls back to synchronous coordinate flushing when requestAnimationFrame is unavailable', () => {
      vi.stubGlobal('requestAnimationFrame', undefined)
      const { eventManager, select, emitsSpy } = createClockDialEvent()
      const selectSpy = vi.spyOn(select, 'selectByCoordinates').mockReturnValue(sampleMark)

      eventManager.onStart({
        button: 0,
        clientX: 30,
        clientY: 30,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)

      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 70, clientY: 90 }))

      expect(selectSpy).toHaveBeenCalledTimes(2)
      expect(selectSpy).toHaveBeenLastCalledWith(70, 90)
      expect(emitsSpy).toHaveBeenCalledWith('input', expect.anything(), 2)
    })

    it('handles undefined container element ref safely and isolates drag state across instances', () => {
      const firstCase = createClockDialEvent({ type: '12' }, 2)
      const secondCase = createClockDialEvent({ type: '12' }, 4)
      firstCase.element.value = undefined

      vi.spyOn(firstCase.select, 'selectByCoordinates').mockReturnValue(sampleMark)
      const secondSelectSpy = vi.spyOn(secondCase.select, 'selectByCoordinates').mockReturnValue(sampleMark)

      const markTarget = document.createElement('span')
      markTarget.dataset.value = '6'
      expect(() => firstCase.eventManager.onClick({ target: markTarget } as unknown as MouseEvent)).not.toThrow()
      expect(firstCase.model.get()).toBe(6)
      expect(secondCase.model.get()).toBe(4)

      expect(() => firstCase.eventManager.onStart({
        button: 0,
        clientX: 40,
        clientY: 40,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)).not.toThrow()

      window.dispatchEvent(new MouseEvent('mouseup'))
      expect(firstCase.emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 6)
      expect(secondSelectSpy).not.toHaveBeenCalled()
      expect(secondCase.emitsSpy).not.toHaveBeenCalled()
    })

    it('cleans up active drag state on pointercancel and window blur', () => {
      const firstCase = createClockDialEvent()
      vi.spyOn(firstCase.select, 'selectByCoordinates').mockReturnValue(sampleMark)

      firstCase.eventManager.onStart({
        button: 0,
        clientX: 50,
        clientY: 50,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)

      window.dispatchEvent(new Event('pointercancel'))
      expect(firstCase.emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 2)

      const moveCallsBefore = vi.mocked(firstCase.select.selectByCoordinates).mock.calls.length
      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 90, clientY: 90 }))
      expect(vi.mocked(firstCase.select.selectByCoordinates).mock.calls.length).toBe(moveCallsBefore)

      const secondCase = createClockDialEvent()
      vi.spyOn(secondCase.select, 'selectByCoordinates').mockReturnValue(sampleMark)

      secondCase.eventManager.onStart({
        button: 0,
        clientX: 60,
        clientY: 60,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)

      window.dispatchEvent(new Event('blur'))
      expect(secondCase.emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 2)
    })

    it('cleans up active drag listeners and cancels pending animation frame on onUnmounted without emitting extra change', () => {
      vi.useFakeTimers()
      const { eventManager, select, emitsSpy } = createClockDialEvent()
      const removeListenerSpy = vi.spyOn(window, 'removeEventListener')
      const cancelFrameSpy = vi.spyOn(window, 'cancelAnimationFrame')
      const selectSpy = vi.spyOn(select, 'selectByCoordinates').mockReturnValue(sampleMark)

      eventManager.onStart({
        button: 0,
        clientX: 80,
        clientY: 80,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)

      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 95, clientY: 95 }))
      eventManager.onUnmounted()
      vi.advanceTimersByTime(16)

      expect(cancelFrameSpy).toHaveBeenCalledTimes(1)
      expect(selectSpy).toHaveBeenCalledTimes(1)
      expect(removeListenerSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))
      expect(removeListenerSpy).toHaveBeenCalledWith('mouseup', expect.any(Function))
      expect(removeListenerSpy).toHaveBeenCalledWith('touchmove', expect.any(Function))
      expect(removeListenerSpy).toHaveBeenCalledWith('touchend', expect.any(Function))
      expect(removeListenerSpy).toHaveBeenCalledWith('touchcancel', expect.any(Function))
      expect(removeListenerSpy).toHaveBeenCalledWith('pointercancel', expect.any(Function))
      expect(removeListenerSpy).toHaveBeenCalledWith('blur', expect.any(Function))
      expect(emitsSpy).not.toHaveBeenCalledWith('change', expect.anything(), expect.anything())
    })

    it('ignores non-primary mouse button, disabled/readonly state, and clock mode on onStart', () => {
      const { eventManager, select } = createClockDialEvent()
      const selectSpy = vi.spyOn(select, 'selectByCoordinates')

      eventManager.onStart({
        button: 2,
        clientX: 100,
        clientY: 100,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)
      expect(selectSpy).not.toHaveBeenCalled()

      const readonlyCase = createClockDialEvent({ type: '12', readonly: true })
      const readonlySelectSpy = vi.spyOn(readonlyCase.select, 'selectByCoordinates')
      readonlyCase.eventManager.onStart({
        button: 0,
        clientX: 100,
        clientY: 100,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)
      expect(readonlySelectSpy).not.toHaveBeenCalled()

      const clockCase = createClockDialEvent({ type: '12', clock: true })
      const clockSelectSpy = vi.spyOn(clockCase.select, 'selectByCoordinates')
      clockCase.eventManager.onStart({
        button: 0,
        clientX: 100,
        clientY: 100,
        preventDefault: vi.fn()
      } as unknown as MouseEvent)
      expect(clockSelectSpy).not.toHaveBeenCalled()
    })
  })

  describe('Pick (completed selection)', () => {
    const createMark = () => {
      const mark = document.createElement('span')
      mark.dataset.value = '7'

      return mark
    }

    it('should emit pick for a click without a pointer (detail 0)', () => {
      const { eventManager, emitsSpy } = createClockDialEvent()

      eventManager.onClick({ target: createMark(), detail: 0 } as unknown as MouseEvent)

      expect(emitsSpy).toHaveBeenCalledWith('pickLite', 7)
    })

    it('should not pick twice for a pointer click, which already picks on release', () => {
      const { eventManager, emitsSpy } = createClockDialEvent()

      eventManager.onStart(new MouseEvent('mousedown'))
      window.dispatchEvent(new MouseEvent('mouseup'))
      eventManager.onClick({ target: createMark(), detail: 1 } as unknown as MouseEvent)

      expect(emitsSpy.mock.calls.filter(call => call[0] === 'pickLite')).toHaveLength(1)
    })

    it.each(['Enter', ' '])('should emit pick with the current value on "%s"', (key) => {
      const { eventManager, emitsSpy } = createClockDialEvent()

      eventManager.onKeydown(new KeyboardEvent('keydown', { key }))

      expect(emitsSpy).toHaveBeenCalledWith('pickLite', 2)
    })

    it('should not emit pick while arrows change the value', () => {
      const { eventManager, emitsSpy } = createClockDialEvent()

      eventManager.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }))

      expect(emitsSpy.mock.calls.some(call => call[0] === 'pickLite')).toBe(false)
    })
  })
})
