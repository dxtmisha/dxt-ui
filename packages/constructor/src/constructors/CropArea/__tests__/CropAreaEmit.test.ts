import { describe, expect, expectTypeOf, it, vi } from 'vitest'

import { CropAreaEmit } from '../CropAreaEmit'
import type { CropAreaPosition } from '../CropAreaPosition'
import type { CropAreaDirection } from '../basicTypes'

describe('CropAreaEmit', () => {
  describe('Standard functional requirements (Lazy resolution & event payloads)', () => {
    it('should lazily resolve position and emit resize event with structured parameters', () => {
      const emits = vi.fn()
      const getPosition = vi.fn().mockReturnValue([15, 10, 10, 10])
      const positionGetter = vi.fn(() => ({
        get: getPosition
      } as unknown as CropAreaPosition))

      const emitManager = new CropAreaEmit(positionGetter, emits)

      // Lazy: position getter is not called during construction
      expect(positionGetter).not.toHaveBeenCalled()

      expectTypeOf(emitManager.resize).toEqualTypeOf<(direction: CropAreaDirection, value?: number) => void>()
      emitManager.resize('top', 15)

      expect(positionGetter).toHaveBeenCalledTimes(1)
      expect(getPosition).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('resize', {
        direction: 'top',
        value: 15,
        coordinator: [15, 10, 10, 10]
      })
    })

    it.each<CropAreaDirection>([
      'top',
      'right',
      'bottom',
      'left',
      'right-top',
      'right-bottom',
      'left-top',
      'left-bottom',
      'center'
    ])('should emit resize event for direction %s', (direction) => {
      const emits = vi.fn()
      const mockPosition = {
        get: vi.fn().mockReturnValue([10, 20, 30, 40])
      } as unknown as CropAreaPosition

      const emitManager = new CropAreaEmit(() => mockPosition, emits)
      emitManager.resize(direction, 12.5)

      expect(emits).toHaveBeenCalledWith('resize', {
        direction,
        value: 12.5,
        coordinator: [10, 20, 30, 40]
      })
    })
  })

  describe('Boundary values, SSR safety, and instance isolation', () => {
    it('should preserve numeric 0 when omitted or explicitly passed as value', () => {
      const emits = vi.fn()
      const mockPosition = {
        get: vi.fn().mockReturnValue([0, 0, 0, 0])
      } as unknown as CropAreaPosition

      const emitManager = new CropAreaEmit(() => mockPosition, emits)
      emitManager.resize('center')
      emitManager.resize('top', 0)

      expect(emits).toHaveBeenNthCalledWith(1, 'resize', {
        direction: 'center',
        value: 0,
        coordinator: [0, 0, 0, 0]
      })
      expect(emits).toHaveBeenNthCalledWith(2, 'resize', {
        direction: 'top',
        value: 0,
        coordinator: [0, 0, 0, 0]
      })
    })

    it('should safely no-op in non-DOM SSR runtime and avoid invoking position getter when emits is undefined', () => {
      expect(typeof window).toBe('undefined')

      const positionGetter = vi.fn()
      const emitManager = new CropAreaEmit(positionGetter)

      expect(() => emitManager.resize('left', 10)).not.toThrow()
      expect(positionGetter).not.toHaveBeenCalled()
    })

    it('should isolate event emission across independent instances', () => {
      const emitsPrimary = vi.fn()
      const emitsSecondary = vi.fn()
      const primary = new CropAreaEmit(
        () => ({ get: () => [5, 5, 5, 5] } as unknown as CropAreaPosition),
        emitsPrimary
      )
      const secondary = new CropAreaEmit(
        () => ({ get: () => [20, 20, 20, 20] } as unknown as CropAreaPosition),
        emitsSecondary
      )

      primary.resize('top', 5)

      expect(emitsPrimary).toHaveBeenCalledTimes(1)
      expect(emitsSecondary).not.toHaveBeenCalled()

      secondary.resize('bottom', 20)

      expect(emitsSecondary).toHaveBeenCalledWith('resize', {
        direction: 'bottom',
        value: 20,
        coordinator: [20, 20, 20, 20]
      })
    })
  })
})
