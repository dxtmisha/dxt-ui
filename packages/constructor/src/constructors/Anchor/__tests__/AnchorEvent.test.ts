// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { writeClipboardData } from '@dxtmisha/functional'
import { AnchorEvent } from '../AnchorEvent'
import type { AnchorHref } from '../AnchorHref'
import type { AnchorTo } from '../AnchorTo'
import type { TooltipInclude } from '../../Tooltip'

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual<typeof import('@dxtmisha/functional')>('@dxtmisha/functional')
  return {
    ...actual,
    writeClipboardData: vi.fn().mockResolvedValue(true)
  }
})

describe('AnchorEvent', () => {
  let mockTooltip: { open: ReturnType<typeof vi.fn>, close: ReturnType<typeof vi.fn> }
  let mockHref: { getLink: ReturnType<typeof vi.fn> }
  let mockTo: { go: ReturnType<typeof vi.fn> }

  beforeEach(() => {
    vi.useFakeTimers()
    mockTooltip = {
      open: vi.fn(),
      close: vi.fn()
    }
    mockHref = {
      getLink: vi.fn().mockReturnValue('https://example.com#anchor')
    }
    mockTo = {
      go: vi.fn()
    }
    vi.clearAllMocks()
    vi.mocked(writeClipboardData).mockResolvedValue(true)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function createEvent(
    props: { isCopy?: boolean, delayHide?: number } = {},
    tooltipFactory: () => TooltipInclude | undefined = () => mockTooltip as unknown as TooltipInclude
  ): AnchorEvent {
    const instance = new AnchorEvent(
      props,
      () => mockHref as unknown as AnchorHref,
      () => mockTo as unknown as AnchorTo,
      tooltipFactory
    )
    instance.onMounted()
    return instance
  }

  describe('Copy mode and navigation clicks', () => {
    it('should copy link to clipboard, open tooltip, and reset copy state after delayHide', async () => {
      const anchorEvent = createEvent({ isCopy: true, delayHide: 100 })
      const mockEvent = { preventDefault: vi.fn() } as unknown as MouseEvent

      anchorEvent.onClick(mockEvent)

      expect(mockEvent.preventDefault).toHaveBeenCalled()
      expect(writeClipboardData).toHaveBeenCalledWith('https://example.com#anchor')

      await Promise.resolve()

      expect(anchorEvent.isCopy()).toBe(true)
      expect(mockTooltip.open).toHaveBeenCalledTimes(1)

      vi.advanceTimersByTime(100)

      expect(anchorEvent.isCopy()).toBe(false)
      expect(mockTooltip.close).toHaveBeenCalledTimes(1)
    })

    it('should work cleanly when tooltip getter returns undefined (canCreate=false)', async () => {
      const anchorEvent = createEvent({ isCopy: true, delayHide: 100 }, () => undefined)
      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)

      await Promise.resolve()
      expect(anchorEvent.isCopy()).toBe(true)

      vi.advanceTimersByTime(100)
      expect(anchorEvent.isCopy()).toBe(false)
    })

    it('should respect delayHide=0 (falsy zero boundary) and fallback default delay when undefined', async () => {
      const zeroDelay = createEvent({ isCopy: true, delayHide: 0 })
      zeroDelay.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)

      await Promise.resolve()
      expect(zeroDelay.isCopy()).toBe(true)

      vi.advanceTimersByTime(0)
      expect(zeroDelay.isCopy()).toBe(false)
      expect(mockTooltip.close).toHaveBeenCalledTimes(1)

      vi.clearAllMocks()
      const defaultDelay = createEvent({ isCopy: true })
      defaultDelay.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)

      await Promise.resolve()
      expect(defaultDelay.isCopy()).toBe(true)

      vi.advanceTimersByTime(1023)
      expect(defaultDelay.isCopy()).toBe(true)

      vi.advanceTimersByTime(1)
      expect(defaultDelay.isCopy()).toBe(false)
      expect(mockTooltip.close).toHaveBeenCalledTimes(1)
    })

    it('should cancel and restart delay timer on rapid repeated copy clicks', async () => {
      const anchorEvent = createEvent({ isCopy: true, delayHide: 500 })

      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)
      await Promise.resolve()
      expect(anchorEvent.isCopy()).toBe(true)

      vi.advanceTimersByTime(300)
      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)
      await Promise.resolve()

      vi.advanceTimersByTime(300)
      expect(anchorEvent.isCopy()).toBe(true)
      expect(mockTooltip.close).not.toHaveBeenCalled()

      vi.advanceTimersByTime(200)
      expect(anchorEvent.isCopy()).toBe(false)
      expect(mockTooltip.close).toHaveBeenCalledTimes(1)
    })

    it('should skip clipboard copy when link is empty', () => {
      mockHref.getLink.mockReturnValue('')
      const anchorEvent = createEvent({ isCopy: true })

      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)

      expect(writeClipboardData).not.toHaveBeenCalled()
      expect(anchorEvent.isCopy()).toBe(false)
      expect(mockTooltip.open).not.toHaveBeenCalled()
    })

    it('should scroll to element when props.isCopy is false', () => {
      const anchorEvent = createEvent({ isCopy: false })
      const mockEvent = { preventDefault: vi.fn() } as unknown as MouseEvent

      anchorEvent.onClick(mockEvent)

      expect(mockEvent.preventDefault).toHaveBeenCalled()
      expect(writeClipboardData).not.toHaveBeenCalled()
      expect(mockTo.go).toHaveBeenCalledTimes(1)
    })

    it('should not report success when the clipboard write fails', async () => {
      vi.mocked(writeClipboardData).mockResolvedValueOnce(false)
      const anchorEvent = createEvent({ isCopy: true })

      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)
      await Promise.resolve()
      await Promise.resolve()

      expect(writeClipboardData).toHaveBeenCalledTimes(1)
      expect(anchorEvent.isCopy()).toBe(false)
      expect(mockTooltip.open).not.toHaveBeenCalled()
    })

    it('should handle clipboard rejection gracefully without unhandled errors', async () => {
      vi.mocked(writeClipboardData).mockRejectedValueOnce(new Error('Permission denied'))
      const anchorEvent = createEvent({ isCopy: true })

      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)
      await Promise.resolve()
      await Promise.resolve()

      expect(anchorEvent.isCopy()).toBe(false)
      expect(mockTooltip.open).not.toHaveBeenCalled()
    })
  })

  describe('Keyboard accessibility and IME guard', () => {
    it('should activate copy via Enter/Space keyboard events and ignore IME composing or other keys', () => {
      const anchorEvent = createEvent({ isCopy: true })

      anchorEvent.onKeydown({ key: 'Enter', isComposing: true, preventDefault: vi.fn() } as unknown as KeyboardEvent)
      anchorEvent.onKeydown({ key: 'Escape', isComposing: false, preventDefault: vi.fn() } as unknown as KeyboardEvent)
      anchorEvent.onKeydown({ key: 'Tab', isComposing: false, preventDefault: vi.fn() } as unknown as KeyboardEvent)
      expect(writeClipboardData).not.toHaveBeenCalled()

      const enterEvent = { key: 'Enter', isComposing: false, preventDefault: vi.fn() } as unknown as KeyboardEvent
      anchorEvent.onKeydown(enterEvent)
      expect(enterEvent.preventDefault).toHaveBeenCalledTimes(1)
      expect(writeClipboardData).toHaveBeenCalledTimes(1)

      const spaceEvent = { key: ' ', isComposing: false, preventDefault: vi.fn() } as unknown as KeyboardEvent
      anchorEvent.onKeydown(spaceEvent)
      expect(spaceEvent.preventDefault).toHaveBeenCalledTimes(1)
      expect(writeClipboardData).toHaveBeenCalledTimes(2)
    })

    it('should ignore keydown events when props.isCopy is false', () => {
      const anchorEvent = createEvent({ isCopy: false })
      const enterEvent = { key: 'Enter', isComposing: false, preventDefault: vi.fn() } as unknown as KeyboardEvent

      anchorEvent.onKeydown(enterEvent)

      expect(enterEvent.preventDefault).not.toHaveBeenCalled()
      expect(mockTo.go).not.toHaveBeenCalled()
      expect(writeClipboardData).not.toHaveBeenCalled()
    })
  })

  describe('Lifecycle cleanup and async unmount safety', () => {
    it('should clear pending timeout and ignore clicks after onUnmounted, and resume on re-mount', async () => {
      const anchorEvent = createEvent({ isCopy: true, delayHide: 500 })

      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)
      await Promise.resolve()
      expect(anchorEvent.isCopy()).toBe(true)

      anchorEvent.onUnmounted()
      vi.advanceTimersByTime(1000)

      expect(mockTooltip.close).not.toHaveBeenCalled()

      vi.clearAllMocks()
      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)
      expect(writeClipboardData).not.toHaveBeenCalled()

      anchorEvent.onMounted()
      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)
      expect(writeClipboardData).toHaveBeenCalledTimes(1)
    })

    it('should not trigger copy feedback or start timeout if unmounted while clipboard promise is pending', async () => {
      let resolveClipboard!: (isCopied: boolean) => void
      vi.mocked(writeClipboardData).mockImplementationOnce(
        () => new Promise<boolean>((resolve) => { resolveClipboard = resolve })
      )

      const anchorEvent = createEvent({ isCopy: true, delayHide: 500 })
      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)

      anchorEvent.onUnmounted()
      resolveClipboard(true)
      await Promise.resolve()
      await Promise.resolve()

      expect(anchorEvent.isCopy()).toBe(false)
      expect(mockTooltip.open).not.toHaveBeenCalled()

      vi.advanceTimersByTime(1000)
      expect(mockTooltip.close).not.toHaveBeenCalled()
    })

    it('should stop active timeout when stopAll() is invoked via DesignLifecycleDelayAbstract', async () => {
      const anchorEvent = createEvent({ isCopy: true, delayHide: 500 })

      anchorEvent.onClick({ preventDefault: vi.fn() } as unknown as MouseEvent)
      await Promise.resolve()
      expect(anchorEvent.isCopy()).toBe(true)

      anchorEvent.stopAll()
      vi.advanceTimersByTime(1000)

      expect(mockTooltip.close).not.toHaveBeenCalled()
    })
  })
})
