// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest'
import { ref } from 'vue'
import { DesignLifecycleAbstract, DesignName } from '@dxtmisha/functional'
import * as functional from '@dxtmisha/functional'
import * as functionalBasic from '@dxtmisha/functional-basic'

import { HorizontalScrollSelected } from '../HorizontalScrollSelected'

describe('HorizontalScrollSelected', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('should extend DesignLifecycleAbstract and compute selected class name', () => {
    const naming = new DesignName('d1.horizontalScroll')
    const instance = new HorizontalScrollSelected(ref(undefined), naming)

    expect(instance).toBeInstanceOf(DesignLifecycleAbstract)
    expect(HorizontalScrollSelected.getClassName(naming)).toBe('d1-horizontalScroll__item--selected')
    expect(HorizontalScrollSelected.getClassName(new DesignName('ui.customScroll'))).toBe('ui-customScroll__item--selected')
  })

  it('should scroll to selected element via to() and safely no-op when element or selected item is missing', () => {
    const goScrollToSpy = vi.spyOn(functional, 'goScrollTo').mockImplementation(() => undefined)
    const naming = new DesignName('d1.horizontalScroll')

    const instanceWithoutElement = new HorizontalScrollSelected(ref(undefined), naming)
    instanceWithoutElement.to()
    expect(goScrollToSpy).not.toHaveBeenCalled()

    const container = document.createElement('div')
    const regularItem = document.createElement('div')
    regularItem.className = 'd1-horizontalScroll__item'
    container.appendChild(regularItem)

    const instanceWithoutSelected = new HorizontalScrollSelected(ref(container), naming)
    instanceWithoutSelected.to()
    expect(goScrollToSpy).not.toHaveBeenCalled()

    const selectedItem = document.createElement('div')
    selectedItem.className = 'd1-horizontalScroll__item--selected'
    container.appendChild(selectedItem)

    instanceWithoutSelected.to()
    expect(goScrollToSpy).toHaveBeenCalledTimes(1)
    expect(goScrollToSpy).toHaveBeenCalledWith(container, selectedItem)
  })

  it('should schedule animation frame on mount and scroll when frame executes', () => {
    const container = document.createElement('div')
    const selectedItem = document.createElement('div')
    selectedItem.className = 'd1-horizontalScroll__item--selected'
    container.appendChild(selectedItem)

    const goScrollToSpy = vi.spyOn(functional, 'goScrollTo').mockImplementation(() => undefined)
    let animationFrameCallback: FrameRequestCallback | undefined
    const requestAnimationFrameSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      animationFrameCallback = callback
      return 123
    })

    const instance = new HorizontalScrollSelected(ref(container), new DesignName('d1.horizontalScroll'))
    instance.onMounted()

    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1)
    expect(goScrollToSpy).not.toHaveBeenCalled()

    animationFrameCallback?.(0)
    expect(goScrollToSpy).toHaveBeenCalledTimes(1)
    expect(goScrollToSpy).toHaveBeenCalledWith(container, selectedItem)
  })

  it('should cancel pending animation frame once on stopAll', () => {
    const container = document.createElement('div')
    const selectedItem = document.createElement('div')
    selectedItem.className = 'd1-horizontalScroll__item--selected'
    container.appendChild(selectedItem)

    const requestAnimationFrameSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 123)
    const cancelAnimationFrameSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

    const instance = new HorizontalScrollSelected(ref(container), new DesignName('d1.horizontalScroll'))
    instance.onMounted()
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1)

    instance.stopAll()
    expect(cancelAnimationFrameSpy).toHaveBeenCalledTimes(1)
    expect(cancelAnimationFrameSpy).toHaveBeenCalledWith(123)

    instance.stopAll()
    expect(cancelAnimationFrameSpy).toHaveBeenCalledTimes(1)
  })

  it('should skip requestAnimationFrame and cancelAnimationFrame when isDomRuntime() is false', () => {
    vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(false)
    const requestAnimationFrameSpy = vi.spyOn(window, 'requestAnimationFrame')
    const cancelAnimationFrameSpy = vi.spyOn(window, 'cancelAnimationFrame')

    const instance = new HorizontalScrollSelected(ref(document.createElement('div')), new DesignName('d1.horizontalScroll'))
    instance.onMounted()
    instance.stopAll()

    expect(requestAnimationFrameSpy).not.toHaveBeenCalled()
    expect(cancelAnimationFrameSpy).not.toHaveBeenCalled()
  })

  it('should coalesce repeated onMounted calls by canceling previous pending frame', () => {
    const container = document.createElement('div')
    const selectedItem = document.createElement('div')
    selectedItem.className = 'd1-horizontalScroll__item--selected'
    container.appendChild(selectedItem)

    const goScrollToSpy = vi.spyOn(functional, 'goScrollTo').mockImplementation(() => undefined)
    let nextFrameIdentifier = 100
    const callbacks = new Map<number, FrameRequestCallback>()
    const requestAnimationFrameSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      nextFrameIdentifier += 1
      callbacks.set(nextFrameIdentifier, callback)
      return nextFrameIdentifier
    })
    const cancelAnimationFrameSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

    const instance = new HorizontalScrollSelected(ref(container), new DesignName('d1.horizontalScroll'))
    instance.onMounted()
    instance.onMounted()

    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(2)
    expect(cancelAnimationFrameSpy).toHaveBeenCalledTimes(1)
    expect(cancelAnimationFrameSpy).toHaveBeenCalledWith(101)

    callbacks.get(102)?.(0)
    expect(goScrollToSpy).toHaveBeenCalledTimes(1)
    expect(goScrollToSpy).toHaveBeenCalledWith(container, selectedItem)
  })
})
