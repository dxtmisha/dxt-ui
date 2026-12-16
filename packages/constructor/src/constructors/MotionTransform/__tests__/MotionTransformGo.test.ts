// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { MotionTransformGo } from '../MotionTransformGo'
import type { MotionTransformState } from '../MotionTransformState'

describe('MotionTransformGo', () => {
  describe('Standard functional requirements', () => {
    it('should delegate open, close, toggle, and to(boolean) transitions to state manager', () => {
      const stateMock = {
        set: vi.fn(),
        toggle: vi.fn()
      } as unknown as MotionTransformState

      const go = new MotionTransformGo(() => stateMock)

      go.open()
      expect(stateMock.set).toHaveBeenCalledWith(true)

      go.close()
      expect(stateMock.set).toHaveBeenCalledWith(false)

      go.toggle()
      expect(stateMock.toggle).toHaveBeenCalledTimes(1)

      go.to(true)
      expect(stateMock.set).toHaveBeenCalledWith(true)

      go.to(false)
      expect(stateMock.set).toHaveBeenCalledWith(false)
      expect(stateMock.set).toHaveBeenCalledTimes(4)
    })
  })

  describe('Lazy dependency access', () => {
    it('should not invoke the state getter during construction', () => {
      const stateMock = {
        set: vi.fn(),
        toggle: vi.fn()
      } as unknown as MotionTransformState
      const stateGetter = vi.fn(() => stateMock)

      const go = new MotionTransformGo(stateGetter)
      expect(stateGetter).not.toHaveBeenCalled()

      go.open()
      expect(stateGetter).toHaveBeenCalledTimes(1)
    })
  })
})
