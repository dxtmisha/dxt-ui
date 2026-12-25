// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, vi, beforeEach, afterEach } from 'vitest'
import { ref } from 'vue'
import * as functional from '@dxtmisha/functional'
import { TooltipEvent } from '../TooltipEvent'
import type { TooltipClassesData } from '../TooltipClassesData'
import type { TooltipOpen } from '../TooltipOpen'
import type { TooltipStatus } from '../TooltipStatus'
import type { TooltipStyle } from '../TooltipStyle'
import type { TabIndexInclude } from '../../../classes/TabIndexInclude'
import type { TooltipProps } from '../props'

describe('TooltipEvent', () => {
  let mockProps: Partial<TooltipProps>
  let mockClasses: { findControlByTarget: ReturnType<typeof vi.fn>, findFocusableControl: ReturnType<typeof vi.fn>, getIdItem: ReturnType<typeof vi.fn> }
  let mockTabIndex: { findFirstElement: ReturnType<typeof vi.fn>, findLastElement: ReturnType<typeof vi.fn> }
  let mockStyle: { setMove: ReturnType<typeof vi.fn> }
  let mockStatus: { open: ReturnType<typeof ref<boolean>> }
  let mockOpen: { toggle: ReturnType<typeof vi.fn>, noHide: ReturnType<typeof vi.fn> }
  let tooltipEvent: TooltipEvent

  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0)
      return 1
    })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())

    mockProps = {
      embedded: false
    }
    mockClasses = {
      findControlByTarget: vi.fn(),
      findFocusableControl: vi.fn(),
      getIdItem: vi.fn(() => 'tooltip-item')
    }
    mockTabIndex = {
      findFirstElement: vi.fn(),
      findLastElement: vi.fn()
    }
    mockStyle = {
      setMove: vi.fn()
    }
    mockStatus = {
      open: ref(false)
    }
    mockOpen = {
      toggle: vi.fn().mockResolvedValue(undefined),
      noHide: vi.fn()
    }

    tooltipEvent = new TooltipEvent(
      mockProps as Readonly<TooltipProps>,
      () => mockClasses as unknown as TooltipClassesData,
      () => mockOpen as unknown as TooltipOpen,
      () => mockStatus as unknown as TooltipStatus,
      () => mockStyle as unknown as TooltipStyle,
      () => mockTabIndex as unknown as TabIndexInclude
    )
    tooltipEvent.onMounted()
  })

  afterEach(() => {
    tooltipEvent.onUnmounted()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('onFocusin', () => {
    it('should not open when the focus is lost before the next frame', () => {
      let frame: FrameRequestCallback | undefined
      vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        frame = callback
        return 1
      })
      const button = document.createElement('button')
      document.body.appendChild(button)
      button.focus()

      tooltipEvent.onFocusin({ target: button, relatedTarget: null } as unknown as FocusEvent)
      button.blur()
      frame?.(0)

      expect(mockOpen.toggle).not.toHaveBeenCalled()
      button.remove()
    })
  })

  describe('onKeydown', () => {
    it('should move the focus into the tooltip only from the last focusable element of the control', () => {
      const input = document.createElement('input')
      const button = document.createElement('button')
      const link = document.createElement('a')
      const preventDefault = vi.fn()
      mockProps.interactive = true
      mockStatus.open.value = true
      mockClasses.findFocusableControl.mockReturnValue(button)
      mockTabIndex.findFirstElement.mockReturnValue(link)

      tooltipEvent.onKeydown({ key: 'Tab', shiftKey: false, target: input, preventDefault } as unknown as KeyboardEvent)
      expect(preventDefault).not.toHaveBeenCalled()

      tooltipEvent.onKeydown({ key: 'Tab', shiftKey: false, target: button, preventDefault } as unknown as KeyboardEvent)
      expect(preventDefault).toHaveBeenCalledTimes(1)
      expect(mockClasses.findFocusableControl).toHaveBeenCalledWith(true)
    })

    it('should return the focus from the start of the tooltip to the last focusable element of the control', () => {
      const button = document.createElement('button')
      const link = document.createElement('a')
      const focus = vi.spyOn(button, 'focus')
      const preventDefault = vi.fn()
      mockClasses.findFocusableControl.mockReturnValue(button)
      mockTabIndex.findFirstElement.mockReturnValue(link)

      tooltipEvent.onKeydownTooltip({ key: 'Tab', shiftKey: true, target: link, preventDefault } as unknown as KeyboardEvent)

      expect(mockClasses.findFocusableControl).toHaveBeenCalledWith(true)
      expect(preventDefault).toHaveBeenCalledTimes(1)
      expect(focus).toHaveBeenCalledTimes(1)
    })
  })

  describe('onClick', () => {
    it('should toggle tooltip open and close states when clicking', () => {
      mockStatus.open.value = false
      tooltipEvent.onClick()
      expect(mockOpen.toggle).toHaveBeenCalledWith(true, true)

      mockStatus.open.value = true
      tooltipEvent.onClick()
      expect(mockOpen.toggle).toHaveBeenCalledWith(false, true)
    })

    it('should do nothing on click if component is embedded', () => {
      mockProps.embedded = true
      tooltipEvent.onClick()
      expect(mockOpen.toggle).not.toHaveBeenCalled()
    })

    it('should ignore click during mouseover debounce window and re-enable after 640ms', async () => {
      const mockElement = document.createElement('div')
      mockClasses.findControlByTarget.mockReturnValue(mockElement)

      tooltipEvent.onMouseover({ target: mockElement } as unknown as MouseEvent)
      await Promise.resolve()
      mockOpen.toggle.mockClear()

      tooltipEvent.onClick()
      expect(mockOpen.toggle).not.toHaveBeenCalled()

      vi.advanceTimersByTime(640)
      tooltipEvent.onClick()
      expect(mockOpen.toggle).toHaveBeenCalledWith(true, true)
    })
  })

  describe('onMouseover', () => {
    it('should call open toggle with true if mouse target is control and false otherwise', () => {
      const mockElement = document.createElement('div')
      mockClasses.findControlByTarget.mockReturnValue(mockElement)

      tooltipEvent.onMouseover({ target: mockElement } as unknown as MouseEvent)
      expect(mockClasses.findControlByTarget).toHaveBeenCalledWith(mockElement)
      expect(mockOpen.toggle).toHaveBeenCalledWith(true)

      mockClasses.findControlByTarget.mockReturnValue(undefined)
      tooltipEvent.onMouseover({ target: mockElement } as unknown as MouseEvent)
      expect(mockOpen.toggle).toHaveBeenCalledWith(false)
    })

    it('should do nothing on mouseover if component is embedded', () => {
      mockProps.embedded = true
      tooltipEvent.onMouseover({ target: document.createElement('div') } as unknown as MouseEvent)
      expect(mockOpen.toggle).not.toHaveBeenCalled()
    })
  })

  describe('onMouseoverTooltip', () => {
    it('should prevent hiding by calling noHide()', () => {
      tooltipEvent.onMouseoverTooltip()
      expect(mockOpen.noHide).toHaveBeenCalled()
    })
  })

  describe('onMouseout', () => {
    it('should toggle tooltip state based on relatedTarget control check', () => {
      const mockElement = document.createElement('div')
      mockClasses.findControlByTarget.mockReturnValue(mockElement)

      tooltipEvent.onMouseout({ relatedTarget: mockElement } as unknown as MouseEvent)
      expect(mockClasses.findControlByTarget).toHaveBeenCalledWith(mockElement)
      expect(mockOpen.toggle).toHaveBeenCalledWith(true)
    })

    it('should do nothing on mouseout if relatedTarget is missing or embedded is true', () => {
      tooltipEvent.onMouseout({ relatedTarget: null } as unknown as MouseEvent)
      expect(mockOpen.toggle).not.toHaveBeenCalled()

      mockProps.embedded = true
      tooltipEvent.onMouseout({ relatedTarget: document.createElement('div') } as unknown as MouseEvent)
      expect(mockOpen.toggle).not.toHaveBeenCalled()
    })
  })

  describe('onTransitionend', () => {
    it('should set style move status to true only when propertyName is transform and open is true', () => {
      mockStatus.open.value = true
      tooltipEvent.onTransitionend({ propertyName: 'transform' } as TransitionEvent)
      expect(mockStyle.setMove).toHaveBeenCalledWith(true)

      mockStyle.setMove.mockClear()
      tooltipEvent.onTransitionend({ propertyName: 'opacity' } as TransitionEvent)
      expect(mockStyle.setMove).not.toHaveBeenCalled()

      mockStatus.open.value = false
      tooltipEvent.onTransitionend({ propertyName: 'transform' } as TransitionEvent)
      expect(mockStyle.setMove).not.toHaveBeenCalled()
    })
  })

  describe('lifecycle cleanup', () => {
    it('should ignore events and clear pending frames/timers after onUnmounted', () => {
      tooltipEvent.onUnmounted()

      tooltipEvent.onClick()
      tooltipEvent.onMouseover({ target: document.createElement('div') } as unknown as MouseEvent)
      tooltipEvent.onMouseout({ relatedTarget: document.createElement('div') } as unknown as MouseEvent)
      tooltipEvent.onMouseoverTooltip()
      mockStatus.open.value = true
      tooltipEvent.onTransitionend({ propertyName: 'transform' } as TransitionEvent)

      expect(mockOpen.toggle).not.toHaveBeenCalled()
      expect(mockOpen.noHide).not.toHaveBeenCalled()
      expect(mockStyle.setMove).not.toHaveBeenCalled()
    })

    it('should preserve exact void return types on all public handlers', () => {
      expectTypeOf(tooltipEvent.onMounted).returns.toEqualTypeOf<void>()
      expectTypeOf(tooltipEvent.onUnmounted).returns.toEqualTypeOf<void>()
      expectTypeOf(tooltipEvent.onClick).returns.toEqualTypeOf<void>()
      expectTypeOf(tooltipEvent.onMouseover).returns.toEqualTypeOf<void>()
      expectTypeOf(tooltipEvent.onMouseoverTooltip).returns.toEqualTypeOf<void>()
      expectTypeOf(tooltipEvent.onMouseout).returns.toEqualTypeOf<void>()
      expectTypeOf(tooltipEvent.onTransitionend).returns.toEqualTypeOf<void>()
    })

    it('should safely no-op onClick and onMouseover when isDomRuntime() is false', () => {
      const rafSpy = vi.fn()
      vi.stubGlobal('requestAnimationFrame', rafSpy)
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)

      tooltipEvent.onClick()
      tooltipEvent.onMouseover({ target: document.createElement('div') } as unknown as MouseEvent)

      expect(rafSpy).not.toHaveBeenCalled()
      expect(mockOpen.toggle).not.toHaveBeenCalled()
    })

    it('should not schedule debounce timer if unmounted while mouseover toggle is in flight', async () => {
      let resolveToggle!: () => void
      mockOpen.toggle.mockImplementation(() => new Promise<void>((resolve) => {
        resolveToggle = resolve
      }))

      const control = document.createElement('div')
      mockClasses.findControlByTarget.mockReturnValue(control)
      const setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout')

      tooltipEvent.onMouseover({ target: control } as unknown as MouseEvent)
      tooltipEvent.onUnmounted()
      resolveToggle()
      await Promise.resolve()

      expect(setTimeoutSpy).not.toHaveBeenCalled()
    })
    it('should cancel pending deferred animation frames on unmount and per-channel replacement', () => {
      const queuedFrames = new Map<number, FrameRequestCallback>()
      let nextFrameId = 10

      vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        const id = nextFrameId++
        queuedFrames.set(id, callback)
        return id
      })
      const cancelFrameSpy = vi.fn((id: number) => {
        queuedFrames.delete(id)
      })
      vi.stubGlobal('cancelAnimationFrame', cancelFrameSpy)

      // Rapid double click cancels only the first click frame
      tooltipEvent.onClick()
      tooltipEvent.onClick()
      expect(cancelFrameSpy).toHaveBeenCalledWith(10)

      // Mouseover schedules an independent frame without cancelling the pending click frame
      const control = document.createElement('div')
      mockClasses.findControlByTarget.mockReturnValue(control)
      tooltipEvent.onMouseover({ target: control } as unknown as MouseEvent)
      expect(cancelFrameSpy).not.toHaveBeenCalledWith(11)

      // Unmount cancels all remaining registered frames via stopAnimationFrame()
      tooltipEvent.onUnmounted()
      expect(cancelFrameSpy).toHaveBeenCalledWith(11)
      expect(cancelFrameSpy).toHaveBeenCalledWith(12)
      expect(queuedFrames.size).toBe(0)
    })

    it('should cancel pending mouseover debounce timer on unmount and re-enable events on remount', async () => {
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const control = document.createElement('div')
      mockClasses.findControlByTarget.mockReturnValue(control)

      tooltipEvent.onMouseover({ target: control } as unknown as MouseEvent)
      await Promise.resolve()

      tooltipEvent.onUnmounted()
      expect(clearTimeoutSpy).toHaveBeenCalled()

      // Remount resets unmounted flag and allows normal click toggling immediately
      mockOpen.toggle.mockClear()
      tooltipEvent.onMounted()
      tooltipEvent.onClick()
      expect(mockOpen.toggle).toHaveBeenCalledWith(true, true)
    })
  })
})
