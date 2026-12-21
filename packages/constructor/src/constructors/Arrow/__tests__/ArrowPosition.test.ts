// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignLifecycleAbstract, DesignName } from '@dxtmisha/functional'
import { ArrowElement } from '../ArrowElement'
import { ArrowPosition } from '../ArrowPosition'
import { ArrowDirection } from '../basicTypes'
import type { ArrowElementTarget } from '../ArrowElementTarget'
import type { ArrowParent } from '../ArrowParent'
import type { ArrowProps } from '../props'

describe('ArrowPosition', () => {
  let mockElementItem: {
    width: number
    height: number
    getRect: () => DOMRect
    getRectBorder: () => DOMRect
    getRectArrowLine: () => DOMRect
  }
  let mockElementTarget: {
    getRect: () => DOMRect | undefined
  }
  let mockParent: {
    borderRadiusNumber: number
  }

  beforeEach(() => {
    mockElementItem = {
      width: 10,
      height: 10,
      getRect: () => ({ top: 100, bottom: 120, left: 100, right: 200, width: 100, height: 20 } as DOMRect),
      getRectBorder: () => ({ left: 100, top: 100, width: 100, height: 20 } as DOMRect),
      getRectArrowLine: () => ({ left: 140, width: 20, height: 10, top: 100 } as DOMRect)
    }
    mockElementTarget = {
      getRect: () => ({ top: 80, bottom: 100, left: 120, right: 180, width: 60, height: 20 } as DOMRect)
    }
    mockParent = {
      borderRadiusNumber: 8
    }
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('should resolve direction and shift statically if position is not auto', () => {
    const position = new ArrowPosition(
      { position: 'bottom' },
      () => mockElementItem as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    )

    position.update()

    expect(position.direction.value).toBe(ArrowDirection.BOTTOM)
    expect(position.isX()).toBe(true)
    expect(position.shift.value).toBeDefined()
  })

  it('should resolve undefined direction when position prop is undefined', () => {
    const position = new ArrowPosition(
      { position: undefined },
      () => mockElementItem as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    )

    position.update()

    expect(position.direction.value).toBeUndefined()
    expect(position.isX()).toBe(false)
  })

  it.each([
    {
      name: 'TOP',
      targetRect: { top: 80, bottom: 100, left: 120, right: 180, width: 60, height: 20 } as DOMRect,
      expected: ArrowDirection.TOP
    },
    {
      name: 'BOTTOM',
      targetRect: { top: 120, bottom: 140, left: 120, right: 180, width: 60, height: 20 } as DOMRect,
      expected: ArrowDirection.BOTTOM
    },
    {
      name: 'LEFT',
      targetRect: { top: 102, bottom: 118, left: 60, right: 100, width: 40, height: 16 } as DOMRect,
      expected: ArrowDirection.LEFT
    },
    {
      name: 'RIGHT',
      targetRect: { top: 102, bottom: 118, left: 200, right: 240, width: 40, height: 16 } as DOMRect,
      expected: ArrowDirection.RIGHT
    }
  ])('should resolve auto direction for $name', ({ targetRect, expected }) => {
    mockElementTarget.getRect = () => targetRect
    const position = new ArrowPosition(
      { position: 'auto' },
      () => mockElementItem as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    )

    position.update()

    expect(position.direction.value).toBe(expected)
  })

  it('should clamp shift to minimum when target is near edge or element is narrow', () => {
    mockElementTarget.getRect = () => ({ top: 80, bottom: 100, left: 95, right: 105, width: 10, height: 20 } as DOMRect)
    const position = new ArrowPosition(
      { position: 'auto' },
      () => mockElementItem as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    )

    position.update()

    // min = borderRadiusNumber (8) + width / 2 (5) = 13
    expect(position.shift.value).toBe('13px')
  })

  it('should center shift at axisSize / 2 when element is narrower than 2 * min', () => {
    mockElementItem.getRect = () => ({ top: 100, bottom: 120, left: 100, right: 130, width: 30, height: 20 } as DOMRect)
    mockElementTarget.getRect = () => ({ top: 80, bottom: 100, left: 100, right: 130, width: 30, height: 20 } as DOMRect)
    mockParent.borderRadiusNumber = 16
    mockElementItem.width = 12

    const position = new ArrowPosition(
      { position: 'auto' },
      () => mockElementItem as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    )

    position.update()

    // min = 16 + 6 = 22, width = 30 <= 44 -> centered at 15px
    expect(position.shift.value).toBe('15px')
  })

  it('should calculate clip path correctly across all 4 directions', async () => {
    for (const dir of ['top', 'bottom', 'left', 'right'] as const) {
      const position = new ArrowPosition(
        { position: dir },
        () => mockElementItem as unknown as ArrowElement,
        () => mockElementTarget as unknown as ArrowElementTarget,
        () => mockParent as unknown as ArrowParent
      )

      position.update()
      await new Promise(resolve => requestAnimationFrame(resolve))

      expect(position.clipPath.value).toBeDefined()
      expect(position.clipPath.value).toContain('path(')
    }
  })

  it('should resolve left and right directions correctly', () => {
    const positionLeft = new ArrowPosition(
      { position: 'left' },
      () => mockElementItem as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    )

    positionLeft.update()

    expect(positionLeft.direction.value).toBe(ArrowDirection.LEFT)
    expect(positionLeft.isX()).toBe(false)
    expect(positionLeft.shift.value).toBeDefined()

    const positionRight = new ArrowPosition(
      { position: 'right' },
      () => mockElementItem as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    )

    positionRight.update()

    expect(positionRight.direction.value).toBe(ArrowDirection.RIGHT)
    expect(positionRight.isX()).toBe(false)
    expect(positionRight.shift.value).toBeDefined()
  })

  it('should evaluate static is() properly', () => {
    expect(ArrowPosition.is({ position: 'top' })).toBe(true)
    expect(ArrowPosition.is({ position: 'auto' })).toBe(true)
    expect(ArrowPosition.is({ position: undefined })).toBe(false)
    expect(ArrowPosition.is(undefined)).toBe(false)
  })

  it('should automatically compute clipPath on onMounted for static position', async () => {
    const scope = effectScope()
    const position = scope.run(() => new ArrowPosition(
      { position: 'bottom' },
      () => mockElementItem as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    ))!

    position.onMounted()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(position.direction.value).toBe(ArrowDirection.BOTTOM)
    expect(position.clipPath.value).toBeDefined()
    expect(position.clipPath.value).toContain('path(')

    position.onUnmounted()
    scope.stop()
  })

  it('should compute clipPath synchronously without scheduling a second animation frame', () => {
    const scope = effectScope()
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame')
    const position = scope.run(() => new ArrowPosition(
      { position: 'top' },
      () => mockElementItem as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    ))!

    expect(position).toBeInstanceOf(DesignLifecycleAbstract)

    position.onMounted()
    expect(position.direction.value).toBe(ArrowDirection.TOP)
    expect(position.clipPath.value).toBe('path(\'M0,0 L0,20 L100,20 L100,0 Z M45,0 L55,0 L55,10 L45,10 Z\')')
    expect(rafSpy).not.toHaveBeenCalled()

    position.update()
    position.update()
    expect(rafSpy).not.toHaveBeenCalled()

    position.onUnmounted()
    scope.stop()
  })

  it('should register resize event item and reactive watchers on mount and clean up via stopAll on unmount', async () => {
    const scope = effectScope()
    const observeSpy = vi.fn()
    const disconnectSpy = vi.fn()

    class MockResizeObserver {
      observe = observeSpy
      unobserve = vi.fn()
      disconnect = disconnectSpy
    }

    vi.stubGlobal('ResizeObserver', MockResizeObserver)

    const arrowDom = document.createElement('div')
    document.body.appendChild(arrowDom)

    const props = reactive<ArrowProps>({ position: 'top' })
    const borderWidth = ref('0px')
    const elementItemWithRef = {
      ...mockElementItem,
      element: ref<HTMLElement | undefined>(arrowDom)
    }
    const parentWithBorder = {
      borderRadiusNumber: 8,
      get borderWidth() {
        return borderWidth.value
      },
      isBorder: () => borderWidth.value !== '0px'
    }

    const position = scope.run(() => new ArrowPosition(
      props,
      () => elementItemWithRef as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => parentWithBorder as unknown as ArrowParent
    ))!

    const updateSpy = vi.spyOn(position, 'update')

    position.onMounted()
    expect(observeSpy).toHaveBeenCalledWith(arrowDom)

    props.position = 'bottom'
    await nextTick()
    expect(position.direction.value).toBe(ArrowDirection.BOTTOM)

    updateSpy.mockClear()
    borderWidth.value = '2px'
    await nextTick()
    expect(updateSpy).toHaveBeenCalledTimes(1)

    position.onUnmounted()
    expect(disconnectSpy).toHaveBeenCalledTimes(1)

    updateSpy.mockClear()
    props.position = 'left'
    borderWidth.value = '4px'
    await nextTick()
    expect(updateSpy).not.toHaveBeenCalled()

    scope.stop()
    arrowDom.remove()
  })

  it('should execute safely in SSR runtime without scheduling animation frames', () => {
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame')
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame')

    vi.stubGlobal('window', undefined)
    vi.stubGlobal('document', undefined)

    const position = new ArrowPosition(
      { position: 'top' },
      () => mockElementItem as unknown as ArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    )

    expect(() => position.onMounted()).not.toThrow()
    expect(() => position.update()).not.toThrow()
    expect(() => position.onUnmounted()).not.toThrow()
    expect(rafSpy).not.toHaveBeenCalled()
    expect(cancelSpy).not.toHaveBeenCalled()
  })

  it('should compute accurate direction, shift, and clipPath when parent tooltip is scaled by transform: scale(0.4)', async () => {
    const parentTooltip = document.createElement('div')
    const arrowElementDom = document.createElement('div')
    const borderElementDom = document.createElement('div')
    borderElementDom.className = 'd1-arrow__border'
    const arrowLineElementDom = document.createElement('div')
    arrowLineElementDom.className = 'd1-arrow__arrowLine'

    arrowElementDom.appendChild(borderElementDom)
    arrowElementDom.appendChild(arrowLineElementDom)
    parentTooltip.appendChild(arrowElementDom)

    const unscaledTooltipRect = { left: 100, right: 300, top: 104, bottom: 224, width: 200, height: 120 } as DOMRect
    const scaledTooltipRect = { left: 160, right: 240, top: 68, bottom: 116, width: 80, height: 48 } as DOMRect
    const unscaledArrowLineRect = { left: 194, right: 206, top: 96, bottom: 104, width: 12, height: 8 } as DOMRect
    const scaledArrowLineRect = { left: 197.6, right: 202.4, top: 64.8, bottom: 68, width: 4.8, height: 3.2 } as DOMRect

    vi.spyOn(arrowElementDom, 'getBoundingClientRect').mockImplementation(
      () => parentTooltip.style.transform === 'none' ? unscaledTooltipRect : scaledTooltipRect
    )
    vi.spyOn(borderElementDom, 'getBoundingClientRect').mockImplementation(
      () => parentTooltip.style.transform === 'none' ? unscaledTooltipRect : scaledTooltipRect
    )
    vi.spyOn(arrowLineElementDom, 'getBoundingClientRect').mockImplementation(
      () => parentTooltip.style.transform === 'none' ? unscaledArrowLineRect : scaledArrowLineRect
    )

    vi.spyOn(window, 'getComputedStyle').mockImplementation((target: Element) => {
      if (target === parentTooltip) {
        return {
          transform: 'matrix(0.4, 0, 0, 0.4, 0, 0)',
          scale: 'none',
          getPropertyValue: () => ''
        } as unknown as CSSStyleDeclaration
      }

      return {
        transform: 'none',
        scale: 'none',
        getPropertyValue: (propertyName: string) => {
          if (propertyName === '--d1-arrow-arrowWidth') return '12px'
          if (propertyName === '--d1-arrow-arrowHeight') return '8px'
          return ''
        }
      } as unknown as CSSStyleDeclaration
    })

    const realArrowElement = new ArrowElement(ref(arrowElementDom), new DesignName('d1.arrow'))
    mockElementTarget.getRect = () => ({
      left: 190,
      right: 210,
      top: 80,
      bottom: 100,
      width: 20,
      height: 20
    } as DOMRect)

    const position = new ArrowPosition(
      { position: 'auto' },
      () => realArrowElement,
      () => mockElementTarget as unknown as ArrowElementTarget,
      () => mockParent as unknown as ArrowParent
    )

    position.update()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(position.direction.value).toBe(ArrowDirection.TOP)
    expect(position.shift.value).toBe('100px')
    expect(position.clipPath.value).toBe('path(\'M0,0 L0,120 L200,120 L200,0 Z M94,0 L106,0 L106,8 L94,8 Z\')')
    expect(parentTooltip.style.transform).toBe('')
    expect(parentTooltip.style.transition).toBe('')
  })
})
