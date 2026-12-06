// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import * as functional from '@dxtmisha/functional'

import { HorizontalScroll } from '../HorizontalScroll'
import type { HorizontalScrollProps } from '../props'

describe('HorizontalScroll (Unit)', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  const createInScope = (
    props: Readonly<HorizontalScrollProps> = {},
    elementRef = ref<HTMLDivElement | undefined>(document.createElement('div')),
    designName = 'd1.horizontalScroll',
    constructors?: ConstructorParameters<typeof HorizontalScroll>[6]
  ): HorizontalScroll => {
    const scope = effectScope()
    scopes.push(scope)

    let instance!: HorizontalScroll
    scope.run(() => {
      instance = new HorizontalScroll(
        props,
        elementRef,
        new DesignName(designName),
        undefined,
        undefined,
        undefined,
        constructors
      )
    })

    return instance
  }

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should lazily instantiate scroll helper only when binds is accessed', () => {
      const instance = createInScope()

      expect(instance.hasInstance('scroll')).toBe(false)
      expect(instance.tag).toBe('div')
      expect(instance.slotData).toEqual({
        classItem: 'd1-horizontalScroll__item',
        classItemSelected: 'd1-horizontalScroll__item--selected',
        binds: {
          class: 'd1-horizontalScroll__item'
        }
      })
      expect(instance.hasInstance('scroll')).toBe(false)

      const binds = instance.binds
      expect(instance.hasInstance('scroll')).toBe(true)
      expect(binds.onWheel).toBeTypeOf('function')
    })

    it('should compute slotData BEM classes according to DesignName', () => {
      const instance = createInScope({}, ref(undefined), 'ui.customScroll')

      expect(instance.slotData).toEqual({
        classItem: 'ui-customScroll__item',
        classItemSelected: 'ui-customScroll__item--selected',
        binds: {
          class: 'ui-customScroll__item'
        }
      })
    })

    it('should support DI override for ScrollToXInclude and reactive tag updates', () => {
      const customOnWheel = vi.fn()
      class CustomScroll {
        get binds() {
          return { onWheel: customOnWheel }
        }
      }

      const props = reactive<HorizontalScrollProps>({ tag: 'section' })
      const element = document.createElement('div')
      const elementRef = ref<HTMLDivElement | undefined>(element)
      const instance = createInScope(
        props,
        elementRef,
        'd1.horizontalScroll',
        { scroll: CustomScroll as unknown as typeof import('../../../classes/ScrollToXInclude').ScrollToXInclude }
      )

      expect(instance.tag).toBe('section')
      expect(instance.binds).toEqual({ onWheel: customOnWheel })
      expect(instance.expose.getElement()).toBe(element)

      props.tag = 'nav'
      expect(instance.tag).toBe('nav')
    })

    it('should resolve expose.getElement() dynamically and keep stable toSelected reference', () => {
      const elementRef = ref<HTMLDivElement | undefined>(undefined)
      const instance = createInScope({}, elementRef)

      expect(instance.expose.getElement()).toBeUndefined()
      expect(instance.expose.toSelected).toBe(instance.expose.toSelected)

      const div = document.createElement('div')
      elementRef.value = div
      expect(instance.expose.getElement()).toBe(div)

      elementRef.value = undefined
      expect(instance.expose.getElement()).toBeUndefined()
    })
  })

  describe('Boundary values, falsy traps, and missing DOM targets', () => {
    it('should fall back to div when tag is undefined or empty string', () => {
      expect(createInScope({ tag: undefined }).tag).toBe('div')
      expect(createInScope({ tag: '' }).tag).toBe('div')
    })

    it('should safely no-op toSelected when element is undefined or no selected child exists', () => {
      const goScrollToSpy = vi.spyOn(functional, 'goScrollTo').mockImplementation(() => undefined)

      const instanceWithoutElement = createInScope({}, ref(undefined))
      instanceWithoutElement.expose.toSelected()
      expect(goScrollToSpy).not.toHaveBeenCalled()

      const container = document.createElement('div')
      const regularItem = document.createElement('div')
      regularItem.className = 'd1-horizontalScroll__item'
      container.appendChild(regularItem)

      const instanceWithoutSelected = createInScope({}, ref(container))
      instanceWithoutSelected.expose.toSelected()
      expect(goScrollToSpy).not.toHaveBeenCalled()
    })

    it('should scroll to selected child when expose.toSelected() is invoked directly', () => {
      const container = document.createElement('div')
      const selectedItem = document.createElement('div')
      selectedItem.className = 'd1-horizontalScroll__item--selected'
      container.appendChild(selectedItem)

      const goScrollToSpy = vi.spyOn(functional, 'goScrollTo').mockImplementation(() => undefined)
      const instance = createInScope({}, ref(container))

      instance.expose.toSelected()
      expect(goScrollToSpy).toHaveBeenCalledTimes(1)
      expect(goScrollToSpy).toHaveBeenCalledWith(container, selectedItem)
    })
  })

  describe('Lifecycle, concurrency, SSR isolation, and resource cleanup', () => {
    it('should scroll to selected item on mount and cancel pending animation frame on unmount', async () => {
      const container = document.createElement('div')
      const selectedItem = document.createElement('div')
      selectedItem.className = 'd1-horizontalScroll__item--selected'
      container.appendChild(selectedItem)

      const goScrollToSpy = vi.spyOn(functional, 'goScrollTo').mockImplementation(() => undefined)
      let rafCallback: FrameRequestCallback | undefined
      const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
        rafCallback = callback
        return 123
      })
      const cancelRafSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

      const instance = createInScope({}, ref(container))

      await (instance as unknown as { onMounted: () => Promise<void> }).onMounted()
      expect(rafSpy).toHaveBeenCalledTimes(1)

      ;(instance as unknown as { onUnmounted: () => void }).onUnmounted()
      expect(cancelRafSpy).toHaveBeenCalledTimes(1)
      expect(cancelRafSpy).toHaveBeenCalledWith(123)

      // Subsequent unmount call should not re-cancel already cleared frame id
      ;(instance as unknown as { onUnmounted: () => void }).onUnmounted()
      expect(cancelRafSpy).toHaveBeenCalledTimes(1)

      // Even if a captured rAF callback fires after unmount, it must not scroll
      rafCallback?.(0)
      expect(goScrollToSpy).not.toHaveBeenCalled()

      // Normal active mount execution path
      const instanceActive = createInScope({}, ref(container))
      await (instanceActive as unknown as { onMounted: () => Promise<void> }).onMounted()
      await nextTick()
      rafCallback?.(0)

      expect(goScrollToSpy).toHaveBeenCalledTimes(1)
      expect(goScrollToSpy).toHaveBeenCalledWith(container, selectedItem)
    })

    it('should not schedule requestAnimationFrame if unmounted before nextTick resolves', async () => {
      const container = document.createElement('div')
      const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 456)
      const cancelRafSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

      const instance = createInScope({}, ref(container))
      const mountPromise = (instance as unknown as { onMounted: () => Promise<void> }).onMounted()

      ;(instance as unknown as { onUnmounted: () => void }).onUnmounted()
      await mountPromise

      expect(rafSpy).not.toHaveBeenCalled()
      expect(cancelRafSpy).not.toHaveBeenCalled()
    })

    it('should skip requestAnimationFrame and cancelAnimationFrame when isDomRuntime() is false', async () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const rafSpy = vi.spyOn(window, 'requestAnimationFrame')
      const cancelRafSpy = vi.spyOn(window, 'cancelAnimationFrame')

      const instance = createInScope({}, ref(document.createElement('div')))
      await (instance as unknown as { onMounted: () => Promise<void> }).onMounted()
      ;(instance as unknown as { onUnmounted: () => void }).onUnmounted()

      expect(rafSpy).not.toHaveBeenCalled()
      expect(cancelRafSpy).not.toHaveBeenCalled()
    })

    it('should isolate state and dependencies across multiple instances', () => {
      const first = createInScope({ tag: 'nav' }, ref(document.createElement('div')), 'd1.horizontalScroll')
      const second = createInScope({ tag: 'section' }, ref(document.createElement('div')), 'ui.horizontalScroll')

      expect(first.tag).toBe('nav')
      expect(second.tag).toBe('section')

      void first.binds
      expect(first.hasInstance('scroll')).toBe(true)
      expect(second.hasInstance('scroll')).toBe(false)
    })
  })
})
