// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, vi, beforeEach, afterEach } from 'vitest'
import { effectScope, reactive, nextTick } from 'vue'

import { TooltipOpen } from '../TooltipOpen'
import { TooltipStatus } from '../TooltipStatus'
import type { TooltipPosition } from '../TooltipPosition'
import type { TooltipStyle } from '../TooltipStyle'
import type { TooltipProps } from '../props'

describe('TooltipOpen', () => {
  let mockStyle: {
    setPreparation: ReturnType<typeof vi.fn>
    setShow: ReturnType<typeof vi.fn>
    resetShow: ReturnType<typeof vi.fn>
  }
  let status: TooltipStatus
  let mockPosition: {
    update: ReturnType<typeof vi.fn>
    restoreFocus: ReturnType<typeof vi.fn>
    isOwnElement: ReturnType<typeof vi.fn>
    isControlInside: ReturnType<typeof vi.fn>
  }
  let mockEmits: ReturnType<typeof vi.fn<(event: 'tooltip', open: boolean) => void>>

  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0)
      return 1
    })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())

    mockStyle = {
      setPreparation: vi.fn(),
      setShow: vi.fn(),
      resetShow: vi.fn()
    }
    mockPosition = {
      update: vi.fn(),
      restoreFocus: vi.fn(),
      isOwnElement: vi.fn(() => false),
      isControlInside: vi.fn(() => false)
    }
    mockEmits = vi.fn<(event: 'tooltip', open: boolean) => void>()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function createTooltipOpen(
    initialProperties: Partial<TooltipProps> = {},
    withEmits: boolean = true
  ) {
    const props = reactive<TooltipProps>({
      label: 'test',
      open: false,
      delay: 64,
      delayHide: 0,
      embedded: false,
      ...initialProperties
    })

    status = new TooltipStatus(props)

    const tooltipOpen = new TooltipOpen(
      props,
      () => mockPosition as unknown as TooltipPosition,
      () => status,
      () => mockStyle as unknown as TooltipStyle,
      withEmits ? mockEmits : undefined
    )

    return { tooltipOpen, props }
  }

  describe('tooltip event', () => {
    it('should stay silent when the tooltip is closed before it was shown', async () => {
      const { tooltipOpen } = createTooltipOpen({ delay: 500 })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(100)
      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(1000)

      expect(mockEmits).not.toHaveBeenCalled()
      tooltipOpen.onUnmounted()
    })

    it('should keep the pairs when the tooltip is reopened while it is closing', async () => {
      const { tooltipOpen } = createTooltipOpen()
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(400)
      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(1000)

      expect(mockEmits.mock.calls).toEqual([['tooltip', true], ['tooltip', false]])
      tooltipOpen.onUnmounted()
    })
  })

  describe('Escape', () => {
    it('should not take the Escape key while the tooltip is already closing', async () => {
      const { tooltipOpen } = createTooltipOpen()
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      await tooltipOpen.toggle(false)

      const closing = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true })
      window.dispatchEvent(closing)

      expect(closing.defaultPrevented).toBe(false)
      tooltipOpen.onUnmounted()
    })
  })

  describe('Regression: interrupted opening and lost content', () => {
    it('should finish opening when the pointer returns before the tooltip became visible', async () => {
      const { tooltipOpen } = createTooltipOpen({ delay: 400 })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(150)
      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(150)
      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(400)

      expect(status.open.value).toBe(true)
      expect(mockStyle.setShow).toHaveBeenCalledWith(true)
      expect(mockEmits.mock.calls).toEqual([['tooltip', true]])
    })

    it('should not repeat the opening when the pointer returns to a visible tooltip', async () => {
      const { tooltipOpen } = createTooltipOpen()
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(100)
      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(1000)

      expect(status.open.value).toBe(true)
      expect(mockStyle.setShow).toHaveBeenCalledTimes(1)
      expect(mockEmits).toHaveBeenCalledTimes(1)
    })

    it('should keep the automatic hiding after the pointer leaves and returns', async () => {
      const { tooltipOpen } = createTooltipOpen({ delayHide: 1200 })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(100)
      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(1200 + 384 + 128)

      expect(status.open.value).toBe(false)
      expect(mockEmits).toHaveBeenLastCalledWith('tooltip', false)
    })

    it('should close when disabled while open and reopen when enabled with open prop', async () => {
      const { tooltipOpen, props } = createTooltipOpen({ open: true })
      tooltipOpen.onMounted()
      await nextTick()
      await nextTick()
      vi.advanceTimersByTime(64)

      props.disabled = true
      await nextTick()

      expect(status.open.value).toBe(false)
      expect(status.show.value).toBe(false)
      expect(mockEmits).toHaveBeenLastCalledWith('tooltip', false)

      props.disabled = false
      await nextTick()
      await nextTick()
      await nextTick()
      vi.advanceTimersByTime(64)

      expect(status.open.value).toBe(true)
      expect(mockEmits).toHaveBeenLastCalledWith('tooltip', true)
    })
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should detect auto-open via static is()', () => {
      expect(TooltipOpen.is({ open: true })).toBe(true)
      expect(TooltipOpen.is({ open: false })).toBe(false)
      expect(TooltipOpen.is({})).toBe(false)
      expect(TooltipOpen.is(undefined)).toBe(false)
    })

    it('should preserve exact method return types', () => {
      const { tooltipOpen } = createTooltipOpen()

      expectTypeOf(TooltipOpen.is).returns.toEqualTypeOf<boolean>()
      expectTypeOf(tooltipOpen.toggle).returns.toEqualTypeOf<Promise<void>>()
      expectTypeOf(tooltipOpen.eventStart).returns.toEqualTypeOf<void>()
      expectTypeOf(tooltipOpen.eventStop).returns.toEqualTypeOf<void>()
      expectTypeOf(tooltipOpen.noHide).returns.toEqualTypeOf<void>()
    })

    it('should toggle open correctly with delays, positioning, and emits', async () => {
      const { tooltipOpen } = createTooltipOpen()
      tooltipOpen.onMounted()

      expect(status.open.value).toBe(false)

      await tooltipOpen.toggle(true)

      expect(status.open.value).toBe(true)
      expect(status.show.value).toBe(true)
      expect(mockPosition.update).toHaveBeenCalled()
      expect(status.preparation.value).toBe(true)

      vi.advanceTimersByTime(64)

      expect(mockStyle.setPreparation).toHaveBeenCalledWith(true)
      expect(mockStyle.setShow).toHaveBeenCalledWith(true)
      expect(mockEmits).toHaveBeenCalledWith('tooltip', true)

      tooltipOpen.onUnmounted()
    })

    it('should use 48ms flash delay when flash is true', async () => {
      const { tooltipOpen } = createTooltipOpen({ delay: 300 })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true, true)
      vi.advanceTimersByTime(47)
      expect(mockStyle.setShow).not.toHaveBeenCalled()

      vi.advanceTimersByTime(1)
      expect(mockStyle.setShow).toHaveBeenCalledWith(true)
      expect(mockEmits).toHaveBeenCalledWith('tooltip', true)

      tooltipOpen.onUnmounted()
    })

    it('should toggle close correctly with timing delay and cleanup', async () => {
      const { tooltipOpen } = createTooltipOpen()
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      vi.clearAllMocks()

      await tooltipOpen.toggle(false)

      vi.advanceTimersByTime(384)
      expect(status.open.value).toBe(false)
      expect(mockStyle.resetShow).toHaveBeenCalled()

      vi.advanceTimersByTime(128)
      expect(status.show.value).toBe(false)
      expect(status.preparation.value).toBe(false)
      expect(mockEmits).toHaveBeenCalledWith('tooltip', false)

      tooltipOpen.onUnmounted()
    })

    it('should close after 48ms flash delay when toggle(false, true) is called', async () => {
      const { tooltipOpen } = createTooltipOpen()
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      vi.clearAllMocks()

      await tooltipOpen.toggle(false, true)
      vi.advanceTimersByTime(47)
      expect(status.open.value).toBe(true)

      vi.advanceTimersByTime(1)
      expect(status.open.value).toBe(false)
      expect(mockStyle.resetShow).toHaveBeenCalled()

      vi.advanceTimersByTime(128)
      expect(status.show.value).toBe(false)
      expect(mockEmits).toHaveBeenCalledWith('tooltip', false)

      tooltipOpen.onUnmounted()
    })

    it('should auto-hide tooltip when delayHide property is positive', async () => {
      const { tooltipOpen } = createTooltipOpen({ delayHide: 2000 })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)

      const toggleSpy = vi.spyOn(tooltipOpen, 'toggle')
      vi.advanceTimersByTime(2000)

      expect(toggleSpy).toHaveBeenCalledWith(false)

      tooltipOpen.onUnmounted()
    })

    it('should cancel closing if noHide() is called', async () => {
      const { tooltipOpen } = createTooltipOpen()
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      vi.clearAllMocks()

      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(200)
      tooltipOpen.noHide()
      vi.advanceTimersByTime(500)

      expect(status.open.value).toBe(true)

      tooltipOpen.onUnmounted()
    })

    it('should cancel pending delayed close when toggle(true) is called before timeoutTo fires', async () => {
      const { tooltipOpen } = createTooltipOpen()
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      vi.clearAllMocks()

      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(200)
      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(500)

      expect(status.open.value).toBe(true)
      expect(status.show.value).toBe(true)
      expect(mockEmits).not.toHaveBeenCalledWith('tooltip', false)

      tooltipOpen.onUnmounted()
    })

    it('should auto-open immediately on mount when props.open is initially true', async () => {
      const { tooltipOpen } = createTooltipOpen({ open: true })
      tooltipOpen.onMounted()

      await nextTick()
      await nextTick()
      vi.advanceTimersByTime(64)

      expect(status.open.value).toBe(true)
      expect(mockStyle.setShow).toHaveBeenCalledWith(true)
      expect(mockEmits).toHaveBeenCalledWith('tooltip', true)

      tooltipOpen.onUnmounted()
    })

    it('should react to props.open changes when mounted and stop watching on unmount', async () => {
      const scope = effectScope()
      const { tooltipOpen, props } = createTooltipOpen({ open: false })

      scope.run(() => {
        tooltipOpen.onMounted()
      })

      props.open = true
      await nextTick()
      await nextTick()
      await nextTick()
      vi.advanceTimersByTime(64)

      expect(status.open.value).toBe(true)
      expect(mockEmits).toHaveBeenCalledWith('tooltip', true)

      tooltipOpen.onUnmounted()
      vi.clearAllMocks()

      props.open = false
      await nextTick()
      vi.advanceTimersByTime(1000)

      expect(mockEmits).not.toHaveBeenCalled()
      scope.stop()
    })
  })

  describe('Boundary values, zero/falsy traps, and state transitions', () => {
    it('should handle zero and negative delay/delayHide boundaries without auto-hiding', async () => {
      const { tooltipOpen } = createTooltipOpen({ delay: 0, delayHide: 0 })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(0)

      expect(mockStyle.setShow).toHaveBeenCalledWith(true)
      expect(mockEmits).toHaveBeenCalledWith('tooltip', true)

      vi.advanceTimersByTime(5000)
      expect(status.open.value).toBe(true)
      expect(mockEmits).not.toHaveBeenCalledWith('tooltip', false)

      tooltipOpen.onUnmounted()
    })

    it('should handle undefined delay and negative delayHide safely', async () => {
      const { tooltipOpen } = createTooltipOpen({ delay: undefined, delayHide: -100 }, false)
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(0)

      expect(status.open.value).toBe(true)
      expect(mockStyle.setShow).toHaveBeenCalledWith(true)

      vi.advanceTimersByTime(5000)
      expect(status.open.value).toBe(true)

      tooltipOpen.onUnmounted()
    })

    it('should not open when status.isText() is false (disabled or empty label)', async () => {
      const { tooltipOpen, props } = createTooltipOpen({ disabled: true })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(100)
      expect(status.open.value).toBe(false)
      expect(mockEmits).not.toHaveBeenCalled()

      props.disabled = false
      props.label = ''
      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(100)
      expect(status.open.value).toBe(false)
      expect(mockEmits).not.toHaveBeenCalled()

      tooltipOpen.onUnmounted()
    })

    it('should still close and stop listeners when disabled becomes true while tooltip is open', async () => {
      const { tooltipOpen, props } = createTooltipOpen({ disabled: false, embedded: false })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      expect(status.open.value).toBe(true)
      vi.clearAllMocks()

      // Become disabled while open
      props.disabled = true

      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(384)
      expect(status.open.value).toBe(false)
      expect(mockStyle.resetShow).toHaveBeenCalled()

      vi.advanceTimersByTime(128)
      expect(status.show.value).toBe(false)
      expect(status.preparation.value).toBe(false)
      expect(mockEmits).toHaveBeenCalledWith('tooltip', false)

      // Listeners must have been stopped on close
      const toggleSpy = vi.spyOn(tooltipOpen, 'toggle')
      window.dispatchEvent(new Event('scroll'))
      document.body.dispatchEvent(new MouseEvent('mouseleave'))
      expect(toggleSpy).not.toHaveBeenCalled()

      tooltipOpen.onUnmounted()
    })

    it('should still close when label becomes empty while tooltip is open', async () => {
      const { tooltipOpen, props } = createTooltipOpen({ label: 'Info' })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      vi.clearAllMocks()

      props.label = ''

      await tooltipOpen.toggle(false, true)
      vi.advanceTimersByTime(48)
      expect(status.open.value).toBe(false)

      vi.advanceTimersByTime(128)
      expect(status.show.value).toBe(false)
      expect(status.preparation.value).toBe(false)
      expect(mockEmits).toHaveBeenCalledWith('tooltip', false)

      tooltipOpen.onUnmounted()
    })

    it('should cancel close cleanup and reopen cleanly when toggle(true) is called during cleanup phase', async () => {
      const { tooltipOpen } = createTooltipOpen()
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      vi.clearAllMocks()

      // Start close and let 384ms expire so open becomes false and 128ms cleanup timer is active
      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(384)
      expect(status.open.value).toBe(false)
      expect(status.show.value).toBe(true)

      // Reopen before 128ms cleanup finishes
      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(200)

      expect(status.open.value).toBe(true)
      expect(status.show.value).toBe(true)
      expect(status.preparation.value).toBe(true)
      // The reported state has not changed, so nothing is sent until the real closing
      expect(mockEmits).not.toHaveBeenCalled()

      await tooltipOpen.toggle(false)
      vi.advanceTimersByTime(1000)
      expect(mockEmits.mock.calls).toEqual([['tooltip', false]])

      tooltipOpen.onUnmounted()
    })

    it('should abort stale open transition when toggle(false) interrupts mid-nextTick', async () => {
      const { tooltipOpen } = createTooltipOpen()
      tooltipOpen.onMounted()

      // Start open (pauses at first await nextTick())
      const openPromise = tooltipOpen.toggle(true)
      expect(status.open.value).toBe(true)

      // Immediately cancel with toggle(false) before nextTick resolves
      await tooltipOpen.toggle(false, true)
      await openPromise

      expect(mockPosition.update).not.toHaveBeenCalled()
      expect(mockStyle.setShow).not.toHaveBeenCalled()

      vi.advanceTimersByTime(48 + 128)
      expect(status.open.value).toBe(false)
      expect(status.show.value).toBe(false)
      expect(mockEmits).not.toHaveBeenCalled()

      tooltipOpen.onUnmounted()
    })
  })

  describe('Lifecycle, DOM events, SSR safety, and resource cleanup', () => {
    it('should cancel pending timers and prevent emissions or subsequent toggles after onUnmounted', async () => {
      const { tooltipOpen } = createTooltipOpen({ delay: 200, delayHide: 500 })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      tooltipOpen.onUnmounted()

      vi.advanceTimersByTime(2000)

      expect(mockStyle.setShow).not.toHaveBeenCalled()
      expect(mockEmits).not.toHaveBeenCalled()

      // Subsequent toggle after unmount is a no-op
      await tooltipOpen.toggle(false, true)
      vi.advanceTimersByTime(500)
      expect(mockEmits).not.toHaveBeenCalled()
    })

    it('should cancel deferred animation frames via stopAnimationFrame() on unmount', async () => {
      const queuedFrames = new Map<number, FrameRequestCallback>()
      let nextFrameId = 20

      vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        const id = nextFrameId++
        queuedFrames.set(id, callback)
        return id
      })
      const cancelFrameSpy = vi.fn((id: number) => {
        queuedFrames.delete(id)
      })
      vi.stubGlobal('cancelAnimationFrame', cancelFrameSpy)

      const { tooltipOpen } = createTooltipOpen({ delay: 64 })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      expect(queuedFrames.size).toBe(1)

      tooltipOpen.onUnmounted()
      expect(cancelFrameSpy).toHaveBeenCalledWith(20)
      expect(queuedFrames.size).toBe(0)
    })

    it('should manage scroll-sync and body mouseleave EventItems via DesignLifecycleAbstract', async () => {
      const { tooltipOpen } = createTooltipOpen({ embedded: false })
      tooltipOpen.onMounted()

      // Open tooltip so eventStart() activates managed EventItems
      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      expect(status.open.value).toBe(true)

      // window scroll (handled via EventItem scroll-sync) closes tooltip immediately (flash = true -> 48ms)
      window.dispatchEvent(new Event('scroll'))
      vi.advanceTimersByTime(48)
      expect(status.open.value).toBe(false)
      vi.advanceTimersByTime(128)

      // Reopen and verify document.body mouseleave closes tooltip
      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      expect(status.open.value).toBe(true)

      document.body.dispatchEvent(new MouseEvent('mouseleave'))
      vi.advanceTimersByTime(48)
      expect(status.open.value).toBe(false)
      vi.advanceTimersByTime(128)

      // After unmount, managed EventItems are stopped and cleared via stopAll()
      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      const toggleSpy = vi.spyOn(tooltipOpen, 'toggle')
      tooltipOpen.onUnmounted()

      window.dispatchEvent(new Event('scroll'))
      document.body.dispatchEvent(new MouseEvent('mouseleave'))
      expect(toggleSpy).not.toHaveBeenCalled()
    })

    it('should close while the container is still being scrolled', async () => {
      const { tooltipOpen } = createTooltipOpen({ embedded: false })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)

      // A continuous scroll sends an event more often than the closing delay
      for (let index = 0; index < 6; index++) {
        window.dispatchEvent(new Event('scroll'))
        vi.advanceTimersByTime(16)
      }

      expect(status.open.value).toBe(false)
      tooltipOpen.onUnmounted()
    })

    it('should skip starting scroll/body EventItems when embedded is true', async () => {
      const { tooltipOpen } = createTooltipOpen({ embedded: true })
      tooltipOpen.onMounted()

      await tooltipOpen.toggle(true)
      vi.advanceTimersByTime(64)
      expect(status.open.value).toBe(true)

      const toggleSpy = vi.spyOn(tooltipOpen, 'toggle')
      window.dispatchEvent(new Event('scroll'))
      document.body.dispatchEvent(new MouseEvent('mouseleave'))
      expect(toggleSpy).not.toHaveBeenCalled()

      tooltipOpen.onUnmounted()
    })

    it('should safely ignore eventStart() in non-DOM runtime without throwing', () => {
      const { tooltipOpen } = createTooltipOpen({ embedded: false })
      tooltipOpen.onMounted()

      vi.stubGlobal('window', undefined)
      expect(() => tooltipOpen.eventStart()).not.toThrow()

      vi.unstubAllGlobals()
      tooltipOpen.onUnmounted()
    })
  })
})
