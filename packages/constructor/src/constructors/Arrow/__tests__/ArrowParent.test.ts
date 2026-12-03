// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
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
    expect(parentElement.style.getPropertyValue('--my-arrow-sys-height')).toBe('16')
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
        backgroundColor: 'transparent',
        borderWidth: '',
        borderColor: 'transparent',
        borderRadius: '0px'
      } as CSSStyleDeclaration
    })

    parent.onMounted()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(parent.isBorder()).toBe(false)
    expect(parentElement.dataset.arrow).toBeUndefined()

    parent.onUnmounted()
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

  it('should cancel pending animation frame if unmounted before make() executes', () => {
    const scope = effectScope()
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame')
    const parent = scope.run(() => new ArrowParent(ref(element), new DesignName('my.arrow'), () => mockElementItem))!

    parent.onMounted()
    parent.onUnmounted()

    expect(cancelSpy).toHaveBeenCalled()
    expect(parentElement.classList.contains('my-arrow__parent')).toBe(false)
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
})
