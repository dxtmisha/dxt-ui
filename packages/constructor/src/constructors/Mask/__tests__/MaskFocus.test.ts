import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { MaskBuffer } from '../MaskBuffer'
import { MaskFocus } from '../MaskFocus'

describe('MaskFocus', () => {
  let mockBuffer: MaskBuffer
  let getBuffer: () => MaskBuffer
  let maskFocus: MaskFocus

  beforeEach(() => {
    mockBuffer = {
      reset: vi.fn()
    } as unknown as MaskBuffer
    getBuffer = vi.fn(() => mockBuffer)
    maskFocus = new MaskFocus(getBuffer)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should initialize with focus inactive (false) without touching lazy buffer getter', () => {
      expect(maskFocus.is()).toBe(false)
      expect(getBuffer).not.toHaveBeenCalled()
    })

    it('should preserve exact return types across public API', () => {
      expectTypeOf(maskFocus.is()).toEqualTypeOf<boolean>()
      expectTypeOf(maskFocus.in()).toEqualTypeOf<void>()
      expectTypeOf(maskFocus.out()).toEqualTypeOf<void>()
    })

    it('should activate focus and reset buffer on in()', () => {
      maskFocus.in()

      expect(maskFocus.is()).toBe(true)
      expect(getBuffer).toHaveBeenCalledTimes(1)
      expect(mockBuffer.reset).toHaveBeenCalledTimes(1)
    })

    it('should deactivate focus and reset buffer on out()', () => {
      maskFocus.in()
      expect(maskFocus.is()).toBe(true)

      maskFocus.out()
      expect(maskFocus.is()).toBe(false)
      expect(mockBuffer.reset).toHaveBeenCalledTimes(2)
    })

    it('should clear buffered characters and start state when integrated with a real MaskBuffer', () => {
      const realBuffer = new MaskBuffer()
      const focusWithRealBuffer = new MaskFocus(() => realBuffer)

      realBuffer.go('1')
      realBuffer.go('2')
      expect(realBuffer.is()).toBe(true)

      focusWithRealBuffer.in()
      expect(focusWithRealBuffer.is()).toBe(true)
      expect(realBuffer.is()).toBe(false)
      expect(realBuffer.go('3')).toBe(true)

      realBuffer.go('4')
      expect(realBuffer.is()).toBe(true)

      focusWithRealBuffer.out()
      expect(focusWithRealBuffer.is()).toBe(false)
      expect(realBuffer.is()).toBe(false)
      expect(realBuffer.go('5')).toBe(true)
    })
  })

  describe('Repeated transitions and instance isolation', () => {
    it('should handle repeated in() and out() calls consistently', () => {
      maskFocus.out()
      expect(maskFocus.is()).toBe(false)
      expect(mockBuffer.reset).toHaveBeenCalledTimes(1)

      maskFocus.in()
      maskFocus.in()
      expect(maskFocus.is()).toBe(true)
      expect(mockBuffer.reset).toHaveBeenCalledTimes(3)

      maskFocus.out()
      maskFocus.out()
      expect(maskFocus.is()).toBe(false)
      expect(mockBuffer.reset).toHaveBeenCalledTimes(5)
    })

    it('should maintain completely isolated focus state across separate instances', () => {
      const firstFocus = new MaskFocus(() => new MaskBuffer())
      const secondFocus = new MaskFocus(() => new MaskBuffer())

      firstFocus.in()

      expect(firstFocus.is()).toBe(true)
      expect(secondFocus.is()).toBe(false)
    })
  })
})
