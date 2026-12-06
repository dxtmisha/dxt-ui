// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ref } from 'vue'
import * as functional from '@dxtmisha/functional'
import { AnchorTo } from '../AnchorTo'
import type { AnchorHref } from '../AnchorHref'

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual<typeof import('@dxtmisha/functional')>('@dxtmisha/functional')
  return {
    ...actual,
    goScrollSmooth: vi.fn(),
    isDomRuntime: vi.fn(() => true)
  }
})

describe('AnchorTo', () => {
  let mockElement: HTMLAnchorElement
  let mockHref: { get: ReturnType<typeof vi.fn> }

  beforeEach(() => {
    mockElement = document.createElement('a')
    mockHref = {
      get: vi.fn().mockReturnValue('#anchor-key')
    }
    vi.clearAllMocks()
    vi.mocked(functional.isDomRuntime).mockReturnValue(true)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard scroll and history updates', () => {
    it('should scroll smoothly and replace history state when element and href exist', () => {
      const replaceStateSpy = vi.spyOn(history, 'replaceState')
      const hrefFactory = vi.fn(() => mockHref as unknown as AnchorHref)
      const anchorTo = new AnchorTo(
        { behavior: 'smooth', block: 'start', inline: 'nearest', shift: 10 },
        ref(mockElement),
        hrefFactory
      )

      expect(hrefFactory).not.toHaveBeenCalled()

      anchorTo.go()

      expect(functional.goScrollSmooth).toHaveBeenCalledWith(
        mockElement,
        { behavior: 'smooth', block: 'start', inline: 'nearest' },
        10
      )
      expect(hrefFactory).toHaveBeenCalledTimes(1)
      expect(replaceStateSpy).toHaveBeenCalledWith({}, '', '#anchor-key')
    })

    it.each([
      { behavior: 'auto' as const, block: 'center' as const, inline: 'start' as const, shift: 0, expectedShift: 0 },
      { behavior: 'instant' as const, block: 'end' as const, inline: 'center' as const, shift: -24, expectedShift: -24 },
      { behavior: 'smooth' as const, block: 'nearest' as const, inline: 'end' as const, shift: '128', expectedShift: 128 },
      { behavior: undefined, block: undefined, inline: undefined, shift: undefined, expectedShift: 0 },
      { behavior: undefined, block: undefined, inline: undefined, shift: 'invalid', expectedShift: 0 }
    ])('should forward scroll options and coerce shift=$shift to $expectedShift', ({
      behavior,
      block,
      inline,
      shift,
      expectedShift
    }) => {
      const anchorTo = new AnchorTo(
        { behavior, block, inline, shift },
        ref(mockElement),
        () => mockHref as unknown as AnchorHref
      )

      anchorTo.go()

      expect(functional.goScrollSmooth).toHaveBeenCalledWith(
        mockElement,
        { behavior, block, inline },
        expectedShift
      )
    })
  })

  describe('Boundary guards and SSR safety', () => {
    it('should handle numeric string shift "0" and skip replaceState when href is undefined', () => {
      const replaceStateSpy = vi.spyOn(history, 'replaceState')
      mockHref.get.mockReturnValue(undefined)

      const anchorTo = new AnchorTo(
        { shift: '0' },
        ref(mockElement),
        () => mockHref as unknown as AnchorHref
      )

      anchorTo.go()

      expect(functional.goScrollSmooth).toHaveBeenCalledWith(
        mockElement,
        { behavior: undefined, block: undefined, inline: undefined },
        0
      )
      expect(replaceStateSpy).not.toHaveBeenCalled()
    })

    it('should do nothing and keep href lazy when element ref is undefined', () => {
      const replaceStateSpy = vi.spyOn(history, 'replaceState')
      const hrefFactory = vi.fn(() => mockHref as unknown as AnchorHref)
      const anchorTo = new AnchorTo(
        {},
        ref(undefined),
        hrefFactory
      )

      anchorTo.go()

      expect(functional.goScrollSmooth).not.toHaveBeenCalled()
      expect(replaceStateSpy).not.toHaveBeenCalled()
      expect(hrefFactory).not.toHaveBeenCalled()
    })

    it('should skip DOM scrolling and history updates outside DOM runtime (SSR)', () => {
      vi.mocked(functional.isDomRuntime).mockReturnValue(false)
      const replaceStateSpy = vi.spyOn(history, 'replaceState')
      const hrefFactory = vi.fn(() => mockHref as unknown as AnchorHref)
      const anchorTo = new AnchorTo(
        { shift: 32 },
        ref(mockElement),
        hrefFactory
      )

      anchorTo.go()

      expect(functional.goScrollSmooth).not.toHaveBeenCalled()
      expect(replaceStateSpy).not.toHaveBeenCalled()
      expect(hrefFactory).not.toHaveBeenCalled()
    })
  })
})
