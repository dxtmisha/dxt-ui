// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { ArrowParent } from '../ArrowParent'
import type { ArrowElement } from '../ArrowElement'

describe('ArrowParent', () => {
  let parentElement: HTMLElement
  let element: HTMLElement
  let mockElementItem: ArrowElement

  beforeEach(() => {
    parentElement = document.createElement('div')
    element = document.createElement('div')
    parentElement.appendChild(element)
    document.body.appendChild(parentElement)

    mockElementItem = { height: 16 } as ArrowElement

    vi.spyOn(window, 'getComputedStyle').mockImplementation((targetElement: Element) => {
      if (targetElement === parentElement) {
        return {
          backgroundColor: 'rgb(255, 0, 0)',
          borderWidth: '2px',
          borderColor: 'rgb(0, 255, 0)',
          borderRadius: '8px'
        } as CSSStyleDeclaration
      }
      return {} as CSSStyleDeclaration
    })
  })

  afterEach(() => {
    parentElement.remove()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('should initialize parent parameters and set styling variables on make()', async () => {
    const scope = effectScope()
    const parent = scope.run(() => new ArrowParent(ref(element), new DesignName('my.arrow'), () => mockElementItem))!
    parent.onMounted()

    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parent.elementParent).toBe(parentElement)
    expect(parent.background).toBe('rgb(255, 0, 0)')
    expect(parent.borderWidth).toBe('2px')
    expect(parent.borderColor).toBe('rgb(0, 255, 0)')
    expect(parent.borderRadius).toBe('8px')
    expect(parent.borderRadiusNumber).toBe(8)
    expect(parent.isBorder()).toBe(true)

    expect(parentElement.classList.contains('my-arrow__parent')).toBe(true)
    expect(parentElement.style.getPropertyValue('--my-arrow-sys-height')).toBe('16px')
    expect(parentElement.dataset.arrow).toBe('border')

    parent.onUnmounted()
    expect(parentElement.classList.contains('my-arrow__parent')).toBe(false)
    expect(parentElement.style.getPropertyValue('--my-arrow-sys-height')).toBe('')
    expect(parentElement.dataset.arrow).toBeUndefined()
    scope.stop()
  })

  it('should treat empty or 0px borderWidth as no border and clear stale data-arrow attribute', async () => {
    const scope = effectScope()
    const elementRef = ref<HTMLElement | undefined>(element)
    const parent = scope.run(() => new ArrowParent(elementRef, new DesignName('my.arrow'), () => mockElementItem))!

    parentElement.dataset.arrow = 'border'
    vi.spyOn(window, 'getComputedStyle').mockImplementation(() => {
      return {
        backgroundColor: '',
        borderWidth: '',
        borderColor: '',
        borderRadius: ''
      } as CSSStyleDeclaration
    })

    parent.onMounted()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parent.background).toBe('transparent')
    expect(parent.borderColor).toBe('transparent')
    expect(parent.borderRadius).toBe('0px')
    expect(parent.borderRadiusNumber).toBe(0)
    expect(parent.borderWidth).toBe('0px')
    expect(parent.isBorder()).toBe(false)
    expect(parentElement.dataset.arrow).toBeUndefined()

    parent.onUnmounted()
    scope.stop()
  })

  it('should return safe CSS fallback defaults before mount, preserve getter types, and support height 0', async () => {
    const scope = effectScope()
    const zeroHeightElement = { height: 0 } as ArrowElement
    const parent = scope.run(() => new ArrowParent(ref<HTMLElement | undefined>(undefined), new DesignName('my.arrow'), () => zeroHeightElement))!

    expectTypeOf(parent.background).toEqualTypeOf<string>()
    expectTypeOf(parent.borderColor).toEqualTypeOf<string>()
    expectTypeOf(parent.borderRadius).toEqualTypeOf<string>()
    expectTypeOf(parent.borderRadiusNumber).toEqualTypeOf<number>()
    expectTypeOf(parent.borderWidth).toEqualTypeOf<string>()
    expectTypeOf(parent.elementParent).toEqualTypeOf<HTMLElement | undefined>()
    expectTypeOf(parent.isBorder()).toEqualTypeOf<boolean>()

    expect(parent.background).toBe('transparent')
    expect(parent.borderColor).toBe('transparent')
    expect(parent.borderRadius).toBe('0px')
    expect(parent.borderRadiusNumber).toBe(0)
    expect(parent.borderWidth).toBe('0px')
    expect(parent.elementParent).toBeUndefined()
    expect(parent.isBorder()).toBe(false)

    const mountedParent = scope.run(() => new ArrowParent(ref(element), new DesignName('my.arrow'), () => zeroHeightElement))!
    mountedParent.onMounted()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parentElement.style.getPropertyValue('--my-arrow-sys-height')).toBe('0px')

    mountedParent.onUnmounted()
    scope.stop()
  })

  it('should clean up old parent and reset styles when element ref becomes undefined while mounted', async () => {
    const scope = effectScope()
    const elementRef = ref<HTMLElement | undefined>(element)
    const parent = scope.run(() => new ArrowParent(elementRef, new DesignName('my.arrow'), () => mockElementItem))!

    parent.onMounted()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parentElement.classList.contains('my-arrow__parent')).toBe(true)
    expect(parent.background).toBe('rgb(255, 0, 0)')

    elementRef.value = undefined
    await nextTick()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parentElement.classList.contains('my-arrow__parent')).toBe(false)
    expect(parentElement.style.getPropertyValue('--my-arrow-sys-height')).toBe('')
    expect(parentElement.dataset.arrow).toBeUndefined()
    expect(parent.elementParent).toBeUndefined()
    expect(parent.background).toBe('transparent')
    expect(parent.borderColor).toBe('transparent')
    expect(parent.borderRadius).toBe('0px')
    expect(parent.borderWidth).toBe('0px')

    parent.onUnmounted()
    scope.stop()
  })

  it('should isolate state and cleanup across multiple ArrowParent instances', async () => {
    const scope = effectScope()
    const otherParent = document.createElement('div')
    const otherElement = document.createElement('div')
    otherParent.appendChild(otherElement)
    document.body.appendChild(otherParent)

    vi.spyOn(window, 'getComputedStyle').mockImplementation((targetElement: Element) => {
      if (targetElement === otherParent) {
        return {
          backgroundColor: 'rgb(0, 0, 255)',
          borderWidth: '0px',
          borderColor: 'rgb(0, 0, 0)',
          borderRadius: '4px'
        } as CSSStyleDeclaration
      }
      return {
        backgroundColor: 'rgb(255, 0, 0)',
        borderWidth: '2px',
        borderColor: 'rgb(0, 255, 0)',
        borderRadius: '8px'
      } as CSSStyleDeclaration
    })

    const firstInstance = scope.run(() => new ArrowParent(ref(element), new DesignName('my.arrow'), () => mockElementItem))!
    const secondInstance = scope.run(() => new ArrowParent(ref(otherElement), new DesignName('my.arrow'), () => mockElementItem))!

    firstInstance.onMounted()
    secondInstance.onMounted()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(firstInstance.background).toBe('rgb(255, 0, 0)')
    expect(firstInstance.isBorder()).toBe(true)
    expect(secondInstance.background).toBe('rgb(0, 0, 255)')
    expect(secondInstance.isBorder()).toBe(false)

    firstInstance.onUnmounted()
    expect(parentElement.classList.contains('my-arrow__parent')).toBe(false)
    expect(otherParent.classList.contains('my-arrow__parent')).toBe(true)
    expect(secondInstance.background).toBe('rgb(0, 0, 255)')

    secondInstance.onUnmounted()
    otherParent.remove()
    scope.stop()
  })

  it('should clean up old parent when element moves or detaches', async () => {
    const scope = effectScope()
    const secondParent = document.createElement('div')
    document.body.appendChild(secondParent)

    const elementRef = ref<HTMLElement | undefined>(element)
    const parent = scope.run(() => new ArrowParent(elementRef, new DesignName('my.arrow'), () => mockElementItem))!
    parent.onMounted()

    await new Promise(resolve => requestAnimationFrame(resolve))
    expect(parentElement.classList.contains('my-arrow__parent')).toBe(true)

    const secondElement = document.createElement('div')
    secondParent.appendChild(secondElement)
    elementRef.value = secondElement
    await nextTick()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parentElement.classList.contains('my-arrow__parent')).toBe(false)
    expect(secondParent.classList.contains('my-arrow__parent')).toBe(true)

    parent.onUnmounted()
    secondParent.remove()
    scope.stop()
  })

  it('should clean up parent styles on unmount even when element is detached before onUnmounted', async () => {
    const scope = effectScope()
    const elementRef = ref<HTMLElement | undefined>(element)
    const parent = scope.run(() => new ArrowParent(elementRef, new DesignName('my.arrow'), () => mockElementItem))!
    parent.onMounted()

    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parentElement.classList.contains('my-arrow__parent')).toBe(true)
    expect(parentElement.dataset.arrow).toBe('border')

    elementRef.value = undefined
    element.remove()

    expect(elementRef.value).toBeUndefined()
    expect(element.parentElement).toBeNull()

    parent.onUnmounted()

    expect(parentElement.classList.contains('my-arrow__parent')).toBe(false)
    expect(parentElement.style.getPropertyValue('--my-arrow-sys-height')).toBe('')
    expect(parentElement.dataset.arrow).toBeUndefined()
    scope.stop()
  })

  it('should cancel pending animation frame and fall back to element parent if unmounted before make() executes', () => {
    const scope = effectScope()
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame')
    const parent = scope.run(() => new ArrowParent(ref(element), new DesignName('my.arrow'), () => mockElementItem))!

    parentElement.classList.add('my-arrow__parent')
    parentElement.style.setProperty('--my-arrow-sys-height', '16px')
    parentElement.dataset.arrow = 'border'

    parent.onMounted()
    parent.onUnmounted()

    expect(cancelSpy).toHaveBeenCalled()
    expect(parentElement.classList.contains('my-arrow__parent')).toBe(false)
    expect(parentElement.style.getPropertyValue('--my-arrow-sys-height')).toBe('')
    expect(parentElement.dataset.arrow).toBeUndefined()
    scope.stop()
  })

  it('should clear data-arrow before reading getComputedStyle when re-running make() on the same parent', async () => {
    vi.spyOn(window, 'getComputedStyle').mockImplementation((targetElement: Element) => {
      if (targetElement === parentElement) {
        return {
          backgroundColor: 'rgb(255, 0, 0)',
          borderWidth: '2px',
          borderColor: (targetElement as HTMLElement).dataset.arrow === 'border'
            ? 'rgba(0, 0, 0, 0)'
            : 'rgb(0, 255, 0)',
          borderRadius: '8px'
        } as CSSStyleDeclaration
      }
      return {} as CSSStyleDeclaration
    })

    const scope = effectScope()
    const elementRef = ref<HTMLElement | undefined>(element)
    const parent = scope.run(() => new ArrowParent(elementRef, new DesignName('my.arrow'), () => mockElementItem))!
    parent.onMounted()

    await new Promise(resolve => requestAnimationFrame(resolve))
    expect(parent.borderColor).toBe('rgb(0, 255, 0)')
    expect(parentElement.dataset.arrow).toBe('border')

    const siblingElement = document.createElement('div')
    parentElement.appendChild(siblingElement)
    elementRef.value = siblingElement
    await nextTick()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parent.borderColor).toBe('rgb(0, 255, 0)')
    expect(parent.isBorder()).toBe(true)
    expect(parentElement.dataset.arrow).toBe('border')

    parent.onUnmounted()
    scope.stop()
  })

  it('should coalesce repeated animation frames, avoid duplicate watchers on repeated onMounted, and stop watchers on unmount', async () => {
    const scope = effectScope()
    const elementRef = ref<HTMLElement | undefined>(element)
    let nextId = 0
    const pendingCallbacks = new Map<number, FrameRequestCallback>()
    const rafSpy = vi.fn((callback: FrameRequestCallback) => {
      const id = ++nextId
      pendingCallbacks.set(id, callback)
      return id
    })
    const cancelSpy = vi.fn((id: number) => {
      pendingCallbacks.delete(id)
    })

    vi.stubGlobal('requestAnimationFrame', rafSpy)
    vi.stubGlobal('cancelAnimationFrame', cancelSpy)

    const parent = scope.run(() => new ArrowParent(elementRef, new DesignName('my.arrow'), () => mockElementItem))!

    parent.onMounted()
    parent.onMounted()

    expect(cancelSpy).toHaveBeenCalledWith(1)
    expect(pendingCallbacks.size).toBe(1)

    Array.from(pendingCallbacks.values()).forEach(callback => callback(16))
    pendingCallbacks.clear()
    rafSpy.mockClear()

    // Single watcher fires once on element change
    const secondElement = document.createElement('div')
    parentElement.appendChild(secondElement)
    elementRef.value = secondElement
    await nextTick()
    expect(rafSpy).toHaveBeenCalledTimes(1)

    parent.onUnmounted()
    expect(cancelSpy).toHaveBeenCalledTimes(2)
    expect(pendingCallbacks.size).toBe(0)

    // After stopAll() on unmount, element changes no longer schedule frames
    rafSpy.mockClear()
    elementRef.value = element
    await nextTick()
    expect(rafSpy).not.toHaveBeenCalled()

    scope.stop()
  })

  it('should not schedule animation frames or access DOM globals in SSR runtime', () => {
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame')
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame')

    vi.stubGlobal('window', undefined)
    vi.stubGlobal('document', undefined)

    const parent = new ArrowParent(ref<HTMLElement | undefined>(undefined), new DesignName('my.arrow'), () => mockElementItem)

    expect(() => parent.onMounted()).not.toThrow()
    expect(() => parent.onUnmounted()).not.toThrow()
    expect(rafSpy).not.toHaveBeenCalled()
    expect(cancelSpy).not.toHaveBeenCalled()
  })

  it('should expose per-side border widths and detect asymmetric borders', async () => {
    vi.spyOn(window, 'getComputedStyle').mockImplementation((targetElement: Element) => {
      if (targetElement === parentElement) {
        return {
          backgroundColor: 'rgb(255, 255, 255)',
          borderWidth: '2px 0px 4px 1px',
          borderTopWidth: '2px',
          borderRightWidth: '0px',
          borderBottomWidth: '4px',
          borderLeftWidth: '1px',
          borderColor: 'rgb(30, 41, 59)',
          borderRadius: '8px'
        } as CSSStyleDeclaration
      }

      return {} as CSSStyleDeclaration
    })

    const scope = effectScope()
    const parent = scope.run(() => new ArrowParent(ref(element), new DesignName('my.arrow'), () => mockElementItem))!
    parent.onMounted()

    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parent.borderWidth).toBe('2px 0px 4px 1px')
    expect(parent.borderTopWidth).toBe('2px')
    expect(parent.borderRightWidth).toBe('0px')
    expect(parent.borderBottomWidth).toBe('4px')
    expect(parent.borderLeftWidth).toBe('1px')
    expect(parent.isBorder()).toBe(true)
    expect(parentElement.dataset.arrow).toBe('border')

    parent.onUnmounted()
    scope.stop()
  })

  it('should treat all-zero per-side border widths as no border even with multi-value shorthand', async () => {
    vi.spyOn(window, 'getComputedStyle').mockImplementation((targetElement: Element) => {
      if (targetElement === parentElement) {
        return {
          backgroundColor: 'rgb(255, 255, 255)',
          borderWidth: '0px 0px 0px 0px',
          borderTopWidth: '0px',
          borderRightWidth: '0px',
          borderBottomWidth: '0px',
          borderLeftWidth: '0px',
          borderColor: 'rgb(30, 41, 59)',
          borderRadius: '8px'
        } as CSSStyleDeclaration
      }

      return {} as CSSStyleDeclaration
    })

    const scope = effectScope()
    const parent = scope.run(() => new ArrowParent(ref(element), new DesignName('my.arrow'), () => mockElementItem))!
    parent.onMounted()

    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parent.isBorder()).toBe(false)
    expect(parentElement.dataset.arrow).toBeUndefined()

    parent.onUnmounted()
    scope.stop()
  })
})
