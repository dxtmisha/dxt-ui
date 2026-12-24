// @vitest-environment jsdom
import { afterEach, describe, it, expect, vi } from 'vitest'
import type { DraggableWrapperClassesData } from '../DraggableWrapperClassesData'
import type { DraggableWrapperClient } from '../DraggableWrapperClient'
import type { DraggableWrapperDelay } from '../DraggableWrapperDelay'
import { DraggableWrapperEvents } from '../DraggableWrapperEvents'
import type { DraggableWrapperItem } from '../DraggableWrapperItem'
import type { DraggableWrapperPosition } from '../DraggableWrapperPosition'
import type { DraggableWrapperSelection } from '../DraggableWrapperSelection'
import type { DraggableWrapperSquare } from '../DraggableWrapperSquare'

describe('DraggableWrapperEvents', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  const createMockDeps = (options: {
    disabled?: boolean
    clickItem?: HTMLElement
    hasActive?: boolean
    focusItem?: HTMLElement
    isReturn?: boolean
    delayStopReturnsTrue?: boolean
  } = {}) => {
    const props = { disabled: options.disabled ?? false }
    let activeState = options.hasActive ?? true
    const mockClasses = {
      findClick: vi.fn(() => options.clickItem),
      isReturn: vi.fn(() => options.isReturn ?? true)
    }
    const mockClient = {
      prepare: vi.fn(),
      move: vi.fn()
    }
    const mockDelay = {
      start: vi.fn((callback: () => void) => callback()),
      stop: vi.fn(() => options.delayStopReturnsTrue ?? false)
    }
    const activeObj = {
      prepare: vi.fn(),
      get: vi.fn(() => options.clickItem),
      is: vi.fn(() => activeState)
    }
    const focusObj = {
      set: vi.fn(),
      get: vi.fn(() => options.focusItem ?? options.clickItem)
    }
    const mockItem = {
      getActive: () => activeObj,
      getFocus: () => focusObj
    }
    const mockPosition = {
      abort: vi.fn(() => {
        activeState = false
      }),
      reset: vi.fn(() => {
        activeState = false
      }),
      update: vi.fn(),
      stop: vi.fn()
    }
    const mockSelection = {
      prepare: vi.fn(),
      stop: vi.fn()
    }
    const mockSquare = {
      prepare: vi.fn()
    }

    const events = new DraggableWrapperEvents(
      props,
      () => mockClasses as unknown as DraggableWrapperClassesData,
      () => mockClient as unknown as DraggableWrapperClient,
      () => mockDelay as unknown as DraggableWrapperDelay,
      () => mockItem as unknown as DraggableWrapperItem,
      () => mockPosition as unknown as DraggableWrapperPosition,
      () => mockSelection as unknown as DraggableWrapperSelection,
      () => mockSquare as unknown as DraggableWrapperSquare
    )

    return {
      events,
      props,
      mockClasses,
      mockClient,
      mockDelay,
      mockItem,
      activeObj,
      focusObj,
      mockPosition,
      mockSelection,
      mockSquare
    }
  }

  describe('Standard functional requirements (Happy path)', () => {
    it('should expose binds property with mouse and touch listeners', () => {
      const { events } = createMockDeps()
      expect(events.binds).toHaveProperty('onMousedown')
      expect(events.binds).toHaveProperty('onTouchstart')
      expect(events.binds).toHaveProperty('onTransitionend')
    })

    it('should identify drag end and no-buttons events including blur and contextmenu', () => {
      const { events } = createMockDeps()
      expect(events.isEnd(new Event('mouseup'))).toBe(true)
      expect(events.isEnd(new Event('touchend'))).toBe(true)
      expect(events.isEnd(new Event('touchcancel'))).toBe(true)
      expect(events.isEnd(new Event('pointercancel'))).toBe(true)
      expect(events.isEnd(new Event('contextmenu'))).toBe(true)
      expect(events.isEnd(new Event('blur'))).toBe(true)
      expect(events.isEnd(new Event('mousemove'))).toBe(false)

      expect(events.isNoButtons(new MouseEvent('mousemove', { buttons: 0 }))).toBe(true)
      expect(events.isNoButtons(new MouseEvent('mousemove', { buttons: 1 }))).toBe(false)
    })

    it('should initiate drag lifecycle on onMousedown and add window listeners including blur and contextmenu', () => {
      const targetItem = document.createElement('div')
      const addEventListenerSpy = vi.spyOn(window, 'addEventListener')
      const { events, mockItem, mockClient, mockSquare, mockSelection } = createMockDeps({
        clickItem: targetItem
      })

      const mouseEvent = new MouseEvent('mousedown', { cancelable: true, button: 0, clientX: 100, clientY: 200 })
      events.onMousedown(mouseEvent)

      expect(mockItem.getFocus().set).toHaveBeenCalledWith(targetItem)
      expect(mockClient.prepare).toHaveBeenCalled()
      expect(mockItem.getActive().prepare).toHaveBeenCalled()
      expect(mockSquare.prepare).toHaveBeenCalledWith(targetItem)
      expect(mockSelection.prepare).toHaveBeenCalled()
      expect(addEventListenerSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))
      expect(addEventListenerSpy).toHaveBeenCalledWith('blur', expect.any(Function))
      expect(addEventListenerSpy).toHaveBeenCalledWith('contextmenu', expect.any(Function))

      events.onUnmounted()
      addEventListenerSpy.mockRestore()
    })

    it('should coalesce multiple mousemove events via requestAnimationFrame and flush on mouseup', () => {
      vi.useFakeTimers()
      const targetItem = document.createElement('div')
      const { events, mockClient, mockPosition } = createMockDeps({
        clickItem: targetItem,
        hasActive: true
      })

      events.onMousedown(new MouseEvent('mousedown', { cancelable: true, button: 0, clientX: 10, clientY: 10 }))

      // Multiple mousemove events within a single animation frame coalesce to the latest coordinates
      window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1, clientX: 20, clientY: 30 }))
      window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1, clientX: 40, clientY: 50 }))
      window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1, clientX: 60, clientY: 70 }))

      expect(mockClient.move).not.toHaveBeenCalled()

      // Releasing before next animation frame flushes the latest queued coordinates before stop()
      window.dispatchEvent(new MouseEvent('mouseup', { buttons: 0 }))

      expect(mockClient.move).toHaveBeenCalledTimes(1)
      expect(mockClient.move).toHaveBeenCalledWith({ x: 60, y: 70 })
      expect(mockPosition.update).toHaveBeenCalledTimes(1)
      expect(mockPosition.stop).toHaveBeenCalledTimes(1)

      vi.useRealTimers()
    })

    it('should schedule a new animation frame on subsequent mousemove after the prior frame completes', () => {
      vi.useFakeTimers()
      const targetItem = document.createElement('div')
      const { events, mockClient, mockPosition } = createMockDeps({
        clickItem: targetItem,
        hasActive: true
      })

      events.onMousedown(new MouseEvent('mousedown', { cancelable: true, button: 0, clientX: 10, clientY: 10 }))

      window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1, clientX: 25, clientY: 35 }))
      vi.advanceTimersByTime(16)
      expect(mockClient.move).toHaveBeenCalledTimes(1)
      expect(mockClient.move).toHaveBeenLastCalledWith({ x: 25, y: 35 })

      window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1, clientX: 80, clientY: 90 }))
      expect(mockClient.move).toHaveBeenCalledTimes(1)

      vi.advanceTimersByTime(16)
      expect(mockClient.move).toHaveBeenCalledTimes(2)
      expect(mockClient.move).toHaveBeenLastCalledWith({ x: 80, y: 90 })
      expect(mockPosition.update).toHaveBeenCalledTimes(2)

      events.onUnmounted()
      vi.useRealTimers()
    })

    it('should flush mousemove synchronously when requestAnimationFrame is unavailable', () => {
      vi.stubGlobal('requestAnimationFrame', undefined)

      try {
        const targetItem = document.createElement('div')
        const { events, mockClient, mockPosition } = createMockDeps({
          clickItem: targetItem,
          hasActive: true
        })

        events.onMousedown(new MouseEvent('mousedown', { cancelable: true, button: 0, clientX: 5, clientY: 5 }))
        window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1, clientX: 45, clientY: 55 }))

        expect(mockClient.move).toHaveBeenCalledTimes(1)
        expect(mockClient.move).toHaveBeenCalledWith({ x: 45, y: 55 })
        expect(mockPosition.update).toHaveBeenCalledTimes(1)

        events.onUnmounted()
      } finally {
        vi.unstubAllGlobals()
      }
    })

    it('should reset position on onTransitionend for transform and left properties', () => {
      const { events, mockPosition } = createMockDeps()

      events.onTransitionend(new TransitionEvent('transitionend', { propertyName: 'transform' }))
      expect(mockPosition.reset).toHaveBeenCalledTimes(1)

      events.onTransitionend(new TransitionEvent('transitionend', { propertyName: 'left' }))
      expect(mockPosition.reset).toHaveBeenCalledTimes(2)

      events.onTransitionend(new TransitionEvent('transitionend', { propertyName: 'opacity' }))
      expect(mockPosition.reset).toHaveBeenCalledTimes(2)
    })
  })

  describe('Boundary values and edge cases', () => {
    it('should ignore mousedown when component is disabled', () => {
      const targetItem = document.createElement('div')
      const { events, mockItem } = createMockDeps({ disabled: true, clickItem: targetItem })

      events.onMousedown(new MouseEvent('mousedown'))
      expect(mockItem.getFocus().set).not.toHaveBeenCalled()
    })

    it('should ignore mousedown when click did not hit a valid draggable item', () => {
      const { events, mockItem } = createMockDeps({ clickItem: undefined })

      events.onMousedown(new MouseEvent('mousedown', { button: 0 }))
      expect(mockItem.getFocus().set).not.toHaveBeenCalled()
    })

    it('should ignore non-primary mouse buttons (e.g. right-click)', () => {
      const targetItem = document.createElement('div')
      const { events, mockItem } = createMockDeps({ clickItem: targetItem })

      events.onMousedown(new MouseEvent('mousedown', { button: 2 }))
      expect(mockItem.getFocus().set).not.toHaveBeenCalled()
    })
  })

  describe('Lifecycle and cleanup', () => {
    it('should abort drag, cancel pending DesignLifecycleAbstract rAF, clean up window listeners, and avoid position.stop() on onUnmounted when active', () => {
      vi.useFakeTimers()
      const targetItem = document.createElement('div')
      const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener')
      const cancelRafSpy = vi.spyOn(window, 'cancelAnimationFrame')
      const { events, mockClient, mockDelay, mockPosition, mockSelection } = createMockDeps({
        clickItem: targetItem,
        hasActive: true
      })

      // Start drag and queue a move frame via DesignLifecycleAbstract.startAnimationFrame
      events.onMousedown(new MouseEvent('mousedown', { cancelable: true, button: 0 }))
      window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1, clientX: 30, clientY: 40 }))

      events.onUnmounted()
      vi.advanceTimersByTime(32)

      expect(cancelRafSpy).toHaveBeenCalledTimes(1)
      expect(mockClient.move).not.toHaveBeenCalled()
      expect(mockPosition.update).not.toHaveBeenCalled()
      expect(removeEventListenerSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))
      expect(removeEventListenerSpy).toHaveBeenCalledWith('blur', expect.any(Function))
      expect(removeEventListenerSpy).toHaveBeenCalledWith('contextmenu', expect.any(Function))
      expect(mockDelay.stop).toHaveBeenCalledTimes(1)
      expect(mockSelection.stop).toHaveBeenCalledTimes(1)
      expect(mockPosition.abort).toHaveBeenCalledTimes(1)
      expect(mockPosition.stop).not.toHaveBeenCalled()

      cancelRafSpy.mockRestore()
      removeEventListenerSpy.mockRestore()
      vi.useRealTimers()
    })

    it('should also abort pending return transition when unmounted after mouseup before transitionend', () => {
      const targetItem = document.createElement('div')
      const { events, mockPosition, mockSelection } = createMockDeps({
        clickItem: targetItem,
        hasActive: true
      })

      events.onMousedown(new MouseEvent('mousedown', { cancelable: true, button: 0 }))
      window.dispatchEvent(new MouseEvent('mouseup', { buttons: 0 }))

      expect(mockPosition.stop).toHaveBeenCalledTimes(1)
      expect(mockPosition.abort).not.toHaveBeenCalled()

      // Unmount while return transition is still in progress
      events.onUnmounted()
      expect(mockSelection.stop).toHaveBeenCalled()
      expect(mockPosition.abort).toHaveBeenCalledTimes(1)
    })

    it('should do nothing on onUnmounted if drag was never started', () => {
      const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener')
      const { events, mockPosition } = createMockDeps()

      events.onUnmounted()
      expect(removeEventListenerSpy).not.toHaveBeenCalled()
      expect(mockPosition.abort).not.toHaveBeenCalled()
      expect(mockPosition.stop).not.toHaveBeenCalled()

      removeEventListenerSpy.mockRestore()
    })

    it.each(['mouseup', 'touchend', 'blur', 'contextmenu', 'touchcancel'])(
      'should limit click suppression to the released drag after %s',
      (endType) => {
        vi.useFakeTimers()
        const wrapper = document.createElement('div')
        const item = document.createElement('button')
        const sibling = document.createElement('button')
        const outside = document.createElement('button')
        wrapper.append(item, sibling)
        document.body.append(wrapper, outside)
        const { events } = createMockDeps({ clickItem: item })
        wrapper.addEventListener('click', events.onClickCapture, true)
        wrapper.addEventListener('pointerdown', events.resetPendingClick, true)

        const drag = (): void => {
          events.onMousedown(new MouseEvent('mousedown', { button: 0 }))
          window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1, clientX: 50 }))
          window.dispatchEvent(new Event(endType))
        }
        const click = (target: HTMLElement, detail = 1): boolean => target.dispatchEvent(
          new MouseEvent('click', { bubbles: true, cancelable: true, detail })
        )
        const cancelled = endType !== 'mouseup' && endType !== 'touchend'

        try {
          drag()
          expect(click(outside)).toBe(true)
          expect(click(sibling)).toBe(true)
          expect(click(item, 0)).toBe(true)
          expect(click(item)).toBe(cancelled)
          expect(click(item)).toBe(true)

          drag()
          expect(click(wrapper)).toBe(cancelled)

          drag()
          sibling.dispatchEvent(new Event('pointerdown', { bubbles: true }))
          expect(click(wrapper)).toBe(true)

          events.onMousedown(new MouseEvent('mousedown', { button: 0 }))
          window.dispatchEvent(new MouseEvent('mouseup'))
          expect(click(item)).toBe(true)
        } finally {
          events.onUnmounted()
          wrapper.remove()
          outside.remove()
        }
      }
    )

    it('should complete return cleanup via 350ms fallback timer when transitionend never fires', () => {
      vi.useFakeTimers()
      const targetItem = document.createElement('div')
      const { events, mockPosition } = createMockDeps({
        clickItem: targetItem,
        hasActive: true,
        isReturn: true
      })

      events.onMousedown(new MouseEvent('mousedown', { cancelable: true, button: 0 }))
      window.dispatchEvent(new MouseEvent('mouseup', { buttons: 0 }))

      vi.advanceTimersByTime(349)
      expect(mockPosition.reset).not.toHaveBeenCalled()

      vi.advanceTimersByTime(1)
      expect(mockPosition.reset).toHaveBeenCalledTimes(1)
    })

    it('should complete return cleanup on next animation frame when return class is stripped externally', () => {
      vi.useFakeTimers()
      const targetItem = document.createElement('div')
      const { events, mockPosition } = createMockDeps({
        clickItem: targetItem,
        hasActive: true,
        isReturn: false
      })

      events.onMousedown(new MouseEvent('mousedown', { cancelable: true, button: 0 }))
      window.dispatchEvent(new MouseEvent('mouseup', { buttons: 0 }))

      vi.advanceTimersByTime(16)
      expect(mockPosition.reset).toHaveBeenCalledTimes(1)

      vi.advanceTimersByTime(400)
      expect(mockPosition.reset).toHaveBeenCalledTimes(1)
    })

    it('should cancel pre-activation drag when pointer leaves focused item or window loses focus', () => {
      const targetItem = document.createElement('div')
      const otherItem = document.createElement('div')
      const { events, mockClasses, mockDelay, mockPosition } = createMockDeps({
        clickItem: targetItem,
        focusItem: targetItem,
        hasActive: false,
        delayStopReturnsTrue: true
      })

      events.onMousedown(new MouseEvent('mousedown', { cancelable: true, button: 0 }))
      mockClasses.findClick.mockReturnValueOnce(otherItem)
      window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1 }))

      expect(mockDelay.stop).toHaveBeenCalledTimes(1)
      expect(mockPosition.stop).not.toHaveBeenCalled()

      // Window blur terminates active drag
      const blurContext = createMockDeps({
        clickItem: targetItem,
        hasActive: true
      })
      blurContext.events.onMousedown(new MouseEvent('mousedown', { cancelable: true, button: 0 }))
      window.dispatchEvent(new Event('blur'))
      expect(blurContext.mockPosition.stop).toHaveBeenCalledTimes(1)
      blurContext.events.onUnmounted()
    })

    it('should ignore child transitionend events bubbling while active item is returning', () => {
      const wrapper = document.createElement('div')
      const activeItem = document.createElement('div')
      const childButton = document.createElement('button')
      activeItem.appendChild(childButton)
      wrapper.appendChild(activeItem)

      const { events, mockPosition } = createMockDeps({
        clickItem: activeItem,
        hasActive: true
      })

      wrapper.addEventListener('transitionend', events.onTransitionend)

      childButton.dispatchEvent(new TransitionEvent('transitionend', {
        bubbles: true,
        propertyName: 'transform'
      }))
      expect(mockPosition.reset).not.toHaveBeenCalled()

      activeItem.dispatchEvent(new TransitionEvent('transitionend', {
        bubbles: true,
        propertyName: 'transform'
      }))
      expect(mockPosition.reset).toHaveBeenCalledTimes(1)
    })

    it('should terminate drag on pointercancel and clear return fallback on stopAll()', () => {
      vi.useFakeTimers()
      const targetItem = document.createElement('div')
      const removeSpy = vi.spyOn(window, 'removeEventListener')
      const { events, mockPosition } = createMockDeps({
        clickItem: targetItem,
        hasActive: true,
        isReturn: true
      })

      events.onMousedown(new MouseEvent('mousedown', { cancelable: true, button: 0 }))
      window.dispatchEvent(new Event('pointercancel'))

      expect(mockPosition.stop).toHaveBeenCalledTimes(1)
      expect(removeSpy).toHaveBeenCalledWith('pointercancel', expect.any(Function))

      events.stopAll()
      vi.advanceTimersByTime(400)
      expect(mockPosition.reset).not.toHaveBeenCalled()
    })
  })
})
