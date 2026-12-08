// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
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
    it('should lazily instantiate scroll and selected helpers only when accessed', () => {
      const instance = createInScope()

      expect(instance.hasInstance('scroll')).toBe(false)
      expect(instance.hasInstance('selected')).toBe(false)
      expect(instance.tag).toBe('div')
      expect(instance.slotData).toEqual({
        classItem: 'd1-horizontalScroll__item',
        classItemSelected: 'd1-horizontalScroll__item--selected',
        binds: {
          class: 'd1-horizontalScroll__item'
        }
      })
      expect(instance.expose.getElement()).toBeInstanceOf(HTMLDivElement)
      expect(instance.hasInstance('scroll')).toBe(false)
      expect(instance.hasInstance('selected')).toBe(false)

      const binds = instance.i('scroll').binds
      expect(instance.hasInstance('scroll')).toBe(true)
      expect(instance.hasInstance('selected')).toBe(false)
      expect(binds.onWheel).toBeTypeOf('function')

      instance.expose.toSelected()
      expect(instance.hasInstance('selected')).toBe(true)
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

    it('should support DI override for ScrollToXInclude, HorizontalScrollSelected, and reactive tag updates', () => {
      const customOnWheel = vi.fn()
      const customToSelected = vi.fn()
      class CustomScroll {
        get binds() {
          return { onWheel: customOnWheel }
        }
      }
      class CustomSelected {
        to = customToSelected
      }

      const props = reactive<HorizontalScrollProps>({ tag: 'section' })
      const element = document.createElement('div')
      const elementRef = ref<HTMLDivElement | undefined>(element)
      const instance = createInScope(
        props,
        elementRef,
        'd1.horizontalScroll',
        {
          scroll: CustomScroll as unknown as typeof import('../../../classes/ScrollToXInclude').ScrollToXInclude,
          selected: CustomSelected as unknown as typeof import('../HorizontalScrollSelected').HorizontalScrollSelected
        }
      )

      expect(instance.tag).toBe('section')
      expect(instance.i('scroll').binds).toEqual({ onWheel: customOnWheel })
      expect(instance.expose.getElement()).toBe(element)

      instance.expose.toSelected()
      expect(customToSelected).toHaveBeenCalledTimes(1)

      props.tag = 'nav'
      expect(instance.tag).toBe('nav')
    })

    it('should resolve expose.getElement() dynamically and provide toSelected function', () => {
      const elementRef = ref<HTMLDivElement | undefined>(undefined)
      const instance = createInScope({}, elementRef)

      expect(instance.expose.getElement()).toBeUndefined()
      expect(instance.expose.toSelected).toBeTypeOf('function')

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

  describe('Instance isolation', () => {
    it('should isolate state and dependencies across multiple instances', () => {
      const first = createInScope({ tag: 'nav' }, ref(document.createElement('div')), 'd1.horizontalScroll')
      const second = createInScope({ tag: 'section' }, ref(document.createElement('div')), 'ui.horizontalScroll')

      expect(first.tag).toBe('nav')
      expect(second.tag).toBe('section')

      void first.i('scroll').binds
      first.expose.toSelected()
      expect(first.hasInstance('scroll')).toBe(true)
      expect(first.hasInstance('selected')).toBe(true)
      expect(second.hasInstance('scroll')).toBe(false)
      expect(second.hasInstance('selected')).toBe(false)
    })
  })
})
