// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, type Ref } from 'vue'
import { MotionAxisGo } from '../MotionAxisGo'
import type { MotionAxisSlides } from '../MotionAxisSlides'
import type { MotionAxisStatus } from '../MotionAxisStatus'
import type { MotionAxisSelectedValue } from '../basicTypes'
import type { MotionAxisProps } from '../props'

describe('MotionAxisGo', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    cleanups.splice(0).reverse().forEach(stop => stop())
    vi.restoreAllMocks()
  })

  function createMocks(slideOrder: string[] = ['slide-1', 'slide-2', 'slide-3'], activeSlide?: string) {
    let active = activeSlide
    const mockSlides = {
      getByIndex: vi.fn((step: number) => {
        if (slideOrder.length === 0) return undefined
        const index = slideOrder.indexOf(active ?? '')
        if (index === -1) return slideOrder[0]
        const nextIndex = (index + step + slideOrder.length) % slideOrder.length
        return slideOrder[nextIndex]
      }),
      findIndex: vi.fn((...args: [key?: MotionAxisSelectedValue]) => {
        const key = args.length > 0 ? args[0] : active
        return key === undefined ? -1 : slideOrder.indexOf(key)
      })
    } as unknown as MotionAxisSlides

    const mockStatus = {
      get: vi.fn(() => active),
      set: vi.fn((value?: string) => {
        active = value
      }),
      setFlash: vi.fn((value?: string) => {
        active = value
      })
    } as unknown as MotionAxisStatus

    return {
      mockSlides,
      mockStatus
    }
  }

  describe('Standard functional requirements (Initialization, navigation & directional helpers)', () => {
    it('should lazily resolve slides/status and navigate next/back while preserving axis', () => {
      const { mockSlides, mockStatus } = createMocks(['slide-1', 'slide-2'], 'slide-1')
      const slidesGetter = vi.fn(() => mockSlides)
      const statusGetter = vi.fn(() => mockStatus)

      const go = new MotionAxisGo(
        { axis: 'y', direction: 'auto' },
        slidesGetter,
        statusGetter
      )

      expect(slidesGetter).not.toHaveBeenCalled()
      expect(statusGetter).not.toHaveBeenCalled()
      expect(go.axis.value).toBe('y')
      expect(go.direction.value).toBe('auto')

      go.next()
      expect(go.axis.value).toBe('y')
      expect(go.direction.value).toBe('next')
      expect(mockSlides.getByIndex).toHaveBeenCalledWith(1)
      expect(mockStatus.set).toHaveBeenCalledWith('slide-2')

      go.back()
      expect(go.axis.value).toBe('y')
      expect(go.direction.value).toBe('back')
      expect(mockSlides.getByIndex).toHaveBeenCalledWith(-1)
      expect(mockStatus.set).toHaveBeenCalledWith('slide-1')
    })

    it.each<MotionAxisProps['axis']>(['x', 'y', 'z', undefined])(
      'should update axis via setAxis(%s)',
      (axisValue) => {
        const { mockSlides, mockStatus } = createMocks()
        const go = new MotionAxisGo({ axis: 'x' }, () => mockSlides, () => mockStatus)

        go.setAxis(axisValue)
        expect(go.axis.value).toBe(axisValue)
      }
    )

    it.each<MotionAxisProps['direction']>(['next', 'back', 'auto', undefined])(
      'should update direction via setDirection(%s)',
      (directionValue) => {
        const { mockSlides, mockStatus } = createMocks()
        const go = new MotionAxisGo({ direction: 'auto' }, () => mockSlides, () => mockStatus)

        go.setDirection(directionValue)
        expect(go.direction.value).toBe(directionValue)
      }
    )

    it('should compute automatic direction and flash mode in to() without altering axis', () => {
      const { mockSlides, mockStatus } = createMocks(['slide-1', 'slide-2', 'slide-3'], undefined)
      const go = new MotionAxisGo({ axis: 'z', direction: 'auto' }, () => mockSlides, () => mockStatus)

      // When active is -1, uses setFlash without animation and keeps direction untouched
      go.to('slide-2')
      expect(mockStatus.setFlash).toHaveBeenCalledWith('slide-2')
      expect(mockStatus.set).not.toHaveBeenCalled()
      expect(go.direction.value).toBe('auto')
      expect(go.axis.value).toBe('z')

      // Forward target (1 -> 2) sets direction 'next'
      go.to('slide-3')
      expect(go.direction.value).toBe('next')
      expect(mockStatus.set).toHaveBeenCalledWith('slide-3')

      // Backward target (2 -> 0) sets direction 'back'
      go.to('slide-1')
      expect(go.direction.value).toBe('back')
      expect(mockStatus.set).toHaveBeenCalledWith('slide-1')
      expect(go.axis.value).toBe('z')
    })

    it('should set exact axis and direction for directional helpers', () => {
      const { mockSlides, mockStatus } = createMocks(['a', 'b'], 'a')
      const go = new MotionAxisGo({}, () => mockSlides, () => mockStatus)

      go.top('b')
      expect(go.axis.value).toBe('y')
      expect(go.direction.value).toBe('back')
      expect(mockStatus.set).toHaveBeenLastCalledWith('b')

      go.bottom('a')
      expect(go.axis.value).toBe('y')
      expect(go.direction.value).toBe('next')
      expect(mockStatus.set).toHaveBeenLastCalledWith('a')

      go.left('b')
      expect(go.axis.value).toBe('x')
      expect(go.direction.value).toBe('back')
      expect(mockStatus.set).toHaveBeenLastCalledWith('b')

      go.right('a')
      expect(go.axis.value).toBe('x')
      expect(go.direction.value).toBe('next')
      expect(mockStatus.set).toHaveBeenLastCalledWith('a')

      go.down('b')
      expect(go.axis.value).toBe('z')
      expect(go.direction.value).toBe('back')
      expect(mockStatus.set).toHaveBeenLastCalledWith('b')

      go.up('a')
      expect(go.axis.value).toBe('z')
      expect(go.direction.value).toBe('next')
      expect(mockStatus.set).toHaveBeenLastCalledWith('a')

      expect(mockStatus.set).toHaveBeenCalledTimes(6)
    })

    it('should expose strict TypeScript contracts for reactive fields and methods', () => {
      const { mockSlides, mockStatus } = createMocks()
      const go = new MotionAxisGo({}, () => mockSlides, () => mockStatus)

      expectTypeOf(go.axis).toEqualTypeOf<Ref<MotionAxisProps['axis']>>()
      expectTypeOf(go.direction).toEqualTypeOf<Ref<MotionAxisProps['direction']>>()
      expectTypeOf(go.to).toEqualTypeOf<(selected: MotionAxisSelectedValue) => void>()
      expectTypeOf(go.top).toEqualTypeOf<(selected: MotionAxisSelectedValue) => void>()
      expectTypeOf(go.next).toEqualTypeOf<() => void>()
      expectTypeOf(go.back).toEqualTypeOf<() => void>()
    })
  })

  describe('Boundary values, empty slides, and nullish/undefined targets', () => {
    it('should default axis and direction to undefined when props are empty', () => {
      const { mockSlides, mockStatus } = createMocks()
      const go = new MotionAxisGo({}, () => mockSlides, () => mockStatus)

      expect(go.axis.value).toBeUndefined()
      expect(go.direction.value).toBeUndefined()
    })

    it('should handle empty and single-slide collections safely on next/back', () => {
      const empty = createMocks([])
      const goEmpty = new MotionAxisGo({ axis: 'x' }, () => empty.mockSlides, () => empty.mockStatus)

      goEmpty.next()
      expect(goEmpty.direction.value).toBe('next')
      expect(empty.mockStatus.set).toHaveBeenCalledWith(undefined)

      goEmpty.back()
      expect(goEmpty.direction.value).toBe('back')
      expect(empty.mockStatus.set).toHaveBeenCalledWith(undefined)

      const single = createMocks(['only'], 'only')
      const goSingle = new MotionAxisGo({ axis: 'x' }, () => single.mockSlides, () => single.mockStatus)

      goSingle.next()
      expect(single.mockStatus.set).toHaveBeenCalledWith('only')

      goSingle.back()
      expect(single.mockStatus.set).toHaveBeenCalledWith('only')
    })

    it('should reset axis and direction when setAxis() or setDirection() is called with no arguments', () => {
      const { mockSlides, mockStatus } = createMocks()
      const go = new MotionAxisGo({ axis: 'y', direction: 'next' }, () => mockSlides, () => mockStatus)

      go.setAxis()
      go.setDirection()

      expect(go.axis.value).toBeUndefined()
      expect(go.direction.value).toBeUndefined()
    })

    it('should ignore missing, identical, empty-list, and undefined targets in to() without instantiating status on missing targets', () => {
      const { mockSlides, mockStatus } = createMocks(['slide-1', 'slide-2'], 'slide-1')
      const statusGetter = vi.fn(() => mockStatus)
      const go = new MotionAxisGo({ axis: 'x', direction: 'auto' }, () => mockSlides, statusGetter)

      go.to('missing')
      go.to(undefined)
      expect(statusGetter).not.toHaveBeenCalled()

      go.to('slide-1')
      expect(statusGetter).not.toHaveBeenCalled()

      expect(mockStatus.set).not.toHaveBeenCalled()
      expect(mockStatus.setFlash).not.toHaveBeenCalled()
      expect(go.direction.value).toBe('auto')

      const empty = createMocks([])
      const goEmpty = new MotionAxisGo({ axis: 'x', direction: 'auto' }, () => empty.mockSlides, () => empty.mockStatus)

      goEmpty.to('slide-1')
      goEmpty.to(undefined)
      expect(empty.mockStatus.set).not.toHaveBeenCalled()
      expect(empty.mockStatus.setFlash).not.toHaveBeenCalled()
    })

    it('should allow passing undefined to directional helpers', () => {
      const { mockSlides, mockStatus } = createMocks(['slide-1'], 'slide-1')
      const go = new MotionAxisGo({}, () => mockSlides, () => mockStatus)

      go.left(undefined)
      expect(go.axis.value).toBe('x')
      expect(go.direction.value).toBe('back')
      expect(mockStatus.set).toHaveBeenCalledWith(undefined)
    })
  })

  describe('Detached method binding (MotionAxisDesign expose contract)', () => {
    it('should preserve instance context when methods are destructured', () => {
      const { mockSlides, mockStatus } = createMocks(['s1', 's2', 's3'], 's1')
      const go = new MotionAxisGo({ axis: 'x', direction: 'auto' }, () => mockSlides, () => mockStatus)

      const { next, back, to, top, right, bottom, left, down, up, setAxis, setDirection } = go

      setAxis('y')
      setDirection('next')
      expect(go.axis.value).toBe('y')
      expect(go.direction.value).toBe('next')

      next()
      expect(mockStatus.set).toHaveBeenLastCalledWith('s2')

      back()
      expect(mockStatus.set).toHaveBeenLastCalledWith('s1')

      to('s3')
      expect(go.direction.value).toBe('next')
      expect(mockStatus.set).toHaveBeenLastCalledWith('s3')

      top('s1')
      expect(go.axis.value).toBe('y')
      expect(go.direction.value).toBe('back')

      bottom('s2')
      expect(go.axis.value).toBe('y')
      expect(go.direction.value).toBe('next')

      left('s1')
      expect(go.axis.value).toBe('x')
      expect(go.direction.value).toBe('back')

      right('s2')
      expect(go.axis.value).toBe('x')
      expect(go.direction.value).toBe('next')

      down('s1')
      expect(go.axis.value).toBe('z')
      expect(go.direction.value).toBe('back')

      up('s3')
      expect(go.axis.value).toBe('z')
      expect(go.direction.value).toBe('next')
    })
  })

  describe('Lifecycle, reactivity watchers, and instance isolation', () => {
    it('should watch axis and direction props only after onMounted and sync undefined values', async () => {
      const { mockSlides, mockStatus } = createMocks()
      const props = reactive<MotionAxisProps>({ axis: 'x', direction: 'auto' })
      const scope = effectScope()
      cleanups.push(() => scope.stop())

      const go = new MotionAxisGo(props, () => mockSlides, () => mockStatus)

      // Before onMounted, prop mutations should not auto-sync via watch
      props.axis = 'y'
      await nextTick()
      expect(go.axis.value).toBe('x')

      go.setAxis('y')
      expect(go.axis.value).toBe('y')

      scope.run(() => {
        go.onMounted()
      })

      props.axis = 'z'
      props.direction = 'back'
      await nextTick()
      expect(go.axis.value).toBe('z')
      expect(go.direction.value).toBe('back')

      props.axis = undefined
      props.direction = undefined
      await nextTick()
      expect(go.axis.value).toBeUndefined()
      expect(go.direction.value).toBeUndefined()

      // Stopping registered watchers via DesignLifecycleAbstract.stopAll() prevents further syncing
      go.stopAll()
      props.axis = 'x'
      props.direction = 'next'
      await nextTick()
      expect(go.axis.value).toBeUndefined()
      expect(go.direction.value).toBeUndefined()
    })

    it('should deduplicate watchers when onMounted is invoked multiple times', async () => {
      const { mockSlides, mockStatus } = createMocks()
      const props = reactive<MotionAxisProps>({ axis: 'x', direction: 'auto' })
      const scope = effectScope()
      cleanups.push(() => scope.stop())

      const go = new MotionAxisGo(props, () => mockSlides, () => mockStatus)
      const setAxisSpy = vi.spyOn(go, 'setAxis')
      const setDirectionSpy = vi.spyOn(go, 'setDirection')

      scope.run(() => {
        go.onMounted()
        go.onMounted()
      })

      props.axis = 'y'
      props.direction = 'next'
      await nextTick()

      expect(setAxisSpy).toHaveBeenCalledTimes(1)
      expect(setDirectionSpy).toHaveBeenCalledTimes(1)
    })

    it('should isolate reactive state across independent instances', () => {
      const firstMocks = createMocks(['a', 'b'], 'a')
      const secondMocks = createMocks(['a', 'b'], 'a')

      const first = new MotionAxisGo({ axis: 'x', direction: 'auto' }, () => firstMocks.mockSlides, () => firstMocks.mockStatus)
      const second = new MotionAxisGo({ axis: 'y', direction: 'next' }, () => secondMocks.mockSlides, () => secondMocks.mockStatus)

      first.down('b')

      expect(first.axis.value).toBe('z')
      expect(first.direction.value).toBe('back')
      expect(second.axis.value).toBe('y')
      expect(second.direction.value).toBe('next')
    })
  })
})
