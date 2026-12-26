// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref, shallowRef } from 'vue'
import * as functional from '@dxtmisha/functional'

import { TabIndexInclude } from '../TabIndexInclude'

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual<typeof import('@dxtmisha/functional')>('@dxtmisha/functional')
  return {
    ...actual,
    isDomRuntime: vi.fn().mockReturnValue(true),
    isElementVisible: vi.fn().mockReturnValue(true)
  }
})

describe('TabIndexInclude', () => {
  let parentElement: HTMLElement
  let buttonFirst: HTMLButtonElement
  let buttonSecond: HTMLButtonElement
  const instances: TabIndexInclude[] = []

  const createInstance = (
    ...args: ConstructorParameters<typeof TabIndexInclude>
  ): TabIndexInclude => {
    const instance = new TabIndexInclude(...args)
    instances.push(instance)
    return instance
  }

  beforeEach(() => {
    vi.useFakeTimers()

    parentElement = document.createElement('div')
    buttonFirst = document.createElement('button')
    buttonFirst.tabIndex = 0
    buttonSecond = document.createElement('button')
    buttonSecond.tabIndex = 0

    parentElement.append(buttonFirst, buttonSecond)
    document.body.appendChild(parentElement)
  })

  afterEach(() => {
    instances.splice(0).forEach(instance => instance.destroy())
    document.body.innerHTML = ''
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.mocked(functional.isDomRuntime).mockReturnValue(true)
    vi.mocked(functional.isElementVisible).mockReturnValue(true)
  })

  describe('Standard functional requirements (Initialization, lookup, goTo, reset, toggle)', () => {
    it('should find first and last focusable elements with Ref, getter function, and direct element, preserving types', () => {
      const refInstance = createInstance(ref(parentElement))
      expect(refInstance.findFirstElement()).toBe(buttonFirst)
      expect(refInstance.findLastElement()).toBe(buttonSecond)

      const getterInstance = createInstance(() => parentElement)
      expect(getterInstance.findFirstElement()).toBe(buttonFirst)
      expect(getterInstance.findLastElement()).toBe(buttonSecond)

      const directInstance = createInstance(parentElement)
      expect(directInstance.findFirstElement()).toBe(buttonFirst)
      expect(directInstance.findLastElement()).toBe(buttonSecond)

      const emptyInstance = createInstance(() => undefined)
      expect(emptyInstance.findFirstElement()).toBeUndefined()
      expect(emptyInstance.findLastElement()).toBeUndefined()

      expectTypeOf(refInstance.findFirstElement()).toEqualTypeOf<HTMLElement | undefined>()
      expectTypeOf(refInstance.findLastElement()).toEqualTypeOf<HTMLElement | undefined>()
      expectTypeOf(refInstance.goTo()).toEqualTypeOf<TabIndexInclude>()
      expectTypeOf(refInstance.reset()).toEqualTypeOf<TabIndexInclude>()
      expectTypeOf(refInstance.toggle(true)).toEqualTypeOf<TabIndexInclude>()
      expectTypeOf(refInstance.destroy()).toEqualTypeOf<TabIndexInclude>()
    })

    it('should focus the first focusable element on goTo()', () => {
      const tabIndexInclude = createInstance(ref(parentElement))

      expect(tabIndexInclude.goTo()).toBe(tabIndexInclude)
      expect(document.activeElement).toBe(buttonFirst)
    })

    it('should save and return focus to oldElement on reset() when focus is lost to body or detached element', () => {
      const tabIndexInclude = createInstance(ref(parentElement))

      buttonSecond.focus()
      tabIndexInclude.updateOldElement()

      const outsideButton = document.createElement('button')
      outsideButton.tabIndex = 0
      document.body.appendChild(outsideButton)
      outsideButton.focus()
      document.body.removeChild(outsideButton)

      tabIndexInclude.reset()
      vi.runAllTimers()

      expect(document.activeElement).toBe(buttonSecond)
    })

    it('should save active element inside nested ShadowRoot on updateOldElement()', () => {
      const host = document.createElement('div')
      const shadowRoot = host.attachShadow({ mode: 'open' })
      const nestedHost = document.createElement('div')
      const nestedShadowRoot = nestedHost.attachShadow({ mode: 'open' })
      const shadowButton = document.createElement('button')
      shadowButton.tabIndex = 0
      nestedShadowRoot.appendChild(shadowButton)
      shadowRoot.appendChild(nestedHost)
      document.body.appendChild(host)
      shadowButton.focus()

      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.updateOldElement()

      document.body.focus()
      tabIndexInclude.reset()
      vi.runAllTimers()

      expect(nestedShadowRoot.activeElement).toBe(shadowButton)
    })

    it('should NOT overwrite focus on reset() when activeElement moved intentionally to another connected element in body', () => {
      const previousButton = document.createElement('button')
      const targetInput = document.createElement('input')
      document.body.append(previousButton, targetInput)
      previousButton.focus()

      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.updateOldElement()
      targetInput.focus()

      tabIndexInclude.reset()
      vi.runAllTimers()

      expect(document.activeElement).toBe(targetInput)
    })

    it('should return focus to oldElement on reset() when activeElement is still inside the container', () => {
      const previousButton = document.createElement('button')
      document.body.appendChild(previousButton)
      previousButton.focus()

      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.updateOldElement()
      buttonFirst.focus()

      expect(document.activeElement).toBe(buttonFirst)

      const focusSpy = vi.spyOn(previousButton, 'focus')
      tabIndexInclude.reset()
      vi.runAllTimers()

      expect(document.activeElement).toBe(previousButton)
      expect(focusSpy).toHaveBeenCalledWith({ preventScroll: true })

      previousButton.remove()
    })

    it('should skip focusing oldElement and clear saved reference on reset(false)', () => {
      const previousButton = document.createElement('button')
      document.body.appendChild(previousButton)
      previousButton.focus()

      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.updateOldElement()
      tabIndexInclude.goTo()

      const focusSpy = vi.spyOn(previousButton, 'focus')
      tabIndexInclude.reset(false)
      vi.runAllTimers()

      expect(focusSpy).not.toHaveBeenCalled()
      expect((tabIndexInclude as unknown as { oldElement?: Element }).oldElement).toBeUndefined()

      buttonSecond.focus()
      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      const preventSpy = vi.spyOn(tabEvent, 'preventDefault')
      document.body.dispatchEvent(tabEvent)
      expect(preventSpy).not.toHaveBeenCalled()

      previousButton.remove()
    })

    it('should toggle focus management via toggle(true) and toggle(false)', () => {
      const previousButton = document.createElement('button')
      document.body.appendChild(previousButton)
      previousButton.focus()

      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.updateOldElement()

      tabIndexInclude.toggle(true)
      expect(document.activeElement).toBe(buttonFirst)

      buttonFirst.remove()
      buttonSecond.remove()
      tabIndexInclude.toggle(false)
      vi.runAllTimers()

      expect(document.activeElement).toBe(previousButton)
    })
  })

  describe('Tab trapping, keyboard navigation & IME guard', () => {
    it('should wrap focus forward on Tab and backward on Shift+Tab', () => {
      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.goTo()

      buttonSecond.focus()
      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      const forwardPreventSpy = vi.spyOn(tabEvent, 'preventDefault')
      document.body.dispatchEvent(tabEvent)

      expect(document.activeElement).toBe(buttonFirst)
      expect(forwardPreventSpy).toHaveBeenCalledTimes(1)

      const shiftTabEvent = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true })
      const backwardPreventSpy = vi.spyOn(shiftTabEvent, 'preventDefault')
      document.body.dispatchEvent(shiftTabEvent)

      expect(document.activeElement).toBe(buttonSecond)
      expect(backwardPreventSpy).toHaveBeenCalledTimes(1)
    })

    it('should redirect Tab from document.body to first and Shift+Tab from document.body or container to last focusable element', () => {
      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.goTo()

      buttonFirst.blur()
      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      const preventSpy = vi.spyOn(tabEvent, 'preventDefault')
      document.body.dispatchEvent(tabEvent)

      expect(document.activeElement).toBe(buttonFirst)
      expect(preventSpy).toHaveBeenCalledTimes(1)

      buttonFirst.blur()
      const shiftTabBodyEvent = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true })
      const shiftTabBodyPreventSpy = vi.spyOn(shiftTabBodyEvent, 'preventDefault')
      document.body.dispatchEvent(shiftTabBodyEvent)

      expect(document.activeElement).toBe(buttonSecond)
      expect(shiftTabBodyPreventSpy).toHaveBeenCalledTimes(1)

      parentElement.setAttribute('tabindex', '-1')
      parentElement.focus()
      const shiftTabContainerEvent = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true })
      const shiftTabContainerPreventSpy = vi.spyOn(shiftTabContainerEvent, 'preventDefault')
      document.body.dispatchEvent(shiftTabContainerEvent)

      expect(document.activeElement).toBe(buttonSecond)
      expect(shiftTabContainerPreventSpy).toHaveBeenCalledTimes(1)
    })

    it('should not call preventDefault on Tab from document.body when container has no focusable elements', () => {
      buttonFirst.remove()
      buttonSecond.remove()

      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.goTo()
      document.body.focus()

      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      const preventSpy = vi.spyOn(tabEvent, 'preventDefault')
      document.body.dispatchEvent(tabEvent)

      expect(preventSpy).not.toHaveBeenCalled()
    })

    it('should keep focus on single focusable element for both Tab and Shift+Tab', () => {
      buttonSecond.remove()
      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.goTo()

      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      document.body.dispatchEvent(tabEvent)
      expect(document.activeElement).toBe(buttonFirst)

      const shiftTabEvent = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true })
      document.body.dispatchEvent(shiftTabEvent)
      expect(document.activeElement).toBe(buttonFirst)
    })

    it('should ignore Tab keydown during IME composition and non-Tab keys', () => {
      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.goTo()

      buttonSecond.focus()
      const composingEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      Object.defineProperty(composingEvent, 'isComposing', { value: true })
      const composingPreventSpy = vi.spyOn(composingEvent, 'preventDefault')
      document.body.dispatchEvent(composingEvent)
      expect(composingPreventSpy).not.toHaveBeenCalled()

      const enterEvent = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })
      const enterPreventSpy = vi.spyOn(enterEvent, 'preventDefault')
      document.body.dispatchEvent(enterEvent)
      expect(enterPreventSpy).not.toHaveBeenCalled()
    })
  })

  describe('Callback gates (active, activeOpen, activeClose) & boundary conditions', () => {
    it('should skip disabled, inert, and invisible elements when scanning focusables', () => {
      const tabIndexInclude = createInstance(ref(parentElement))

      buttonFirst.disabled = true
      expect(tabIndexInclude.findFirstElement()).toBe(buttonSecond)
      expect(tabIndexInclude.findLastElement()).toBe(buttonSecond)

      buttonFirst.disabled = false
      buttonSecond.disabled = true
      expect(tabIndexInclude.findFirstElement()).toBe(buttonFirst)
      expect(tabIndexInclude.findLastElement()).toBe(buttonFirst)

      buttonSecond.disabled = false
      buttonSecond.setAttribute('inert', '')
      expect(tabIndexInclude.findLastElement()).toBe(buttonFirst)

      vi.mocked(functional.isElementVisible).mockReturnValue(false)
      expect(tabIndexInclude.findFirstElement()).toBeUndefined()
    })

    it('should skip non-focusable clutter nodes, hidden inputs, and tabindex=-1 without checking visibility on plain divs/spans', () => {
      const container = document.createElement('div')
      const span = document.createElement('span')
      const hiddenInput = document.createElement('input')
      hiddenInput.type = 'hidden'
      const negativeTab = document.createElement('button')
      negativeTab.tabIndex = -1
      const link = document.createElement('a')
      link.href = '#target'
      const focusableDiv = document.createElement('div')
      focusableDiv.tabIndex = 0

      container.append(span, hiddenInput, negativeTab, link, focusableDiv)
      document.body.appendChild(container)

      const visibleSpy = vi.mocked(functional.isElementVisible)
      visibleSpy.mockClear()

      const tabIndexInclude = createInstance(ref(container))
      expect(tabIndexInclude.findFirstElement()).toBe(link)
      expect(tabIndexInclude.findLastElement()).toBe(focusableDiv)
      expect(visibleSpy).not.toHaveBeenCalledWith(span)
      expect(visibleSpy).not.toHaveBeenCalledWith(hiddenInput)
      expect(visibleSpy).not.toHaveBeenCalledWith(negativeTab)
    })

    it('should preserve pre-existing tabindex or remove temporary tabindex on container fallback, including repeated goTo() calls', () => {
      const presetContainer = document.createElement('div')
      presetContainer.setAttribute('tabindex', '0')
      document.body.appendChild(presetContainer)

      const presetInstance = createInstance(ref(presetContainer))
      presetInstance.goTo()
      presetInstance.goTo()
      expect(document.activeElement).toBe(presetContainer)
      expect(presetContainer.getAttribute('tabindex')).toBe('-1')

      vi.runAllTimers()
      expect(presetContainer.getAttribute('tabindex')).toBe('0')

      const plainContainer = document.createElement('div')
      document.body.appendChild(plainContainer)

      const plainInstance = createInstance(ref(plainContainer))
      plainInstance.goTo()
      plainInstance.goTo()
      expect(document.activeElement).toBe(plainContainer)
      expect(plainContainer.getAttribute('tabindex')).toBe('-1')

      vi.runAllTimers()
      expect(plainContainer.hasAttribute('tabindex')).toBe(false)
    })

    it('should restore temporary tabindex immediately on reset(), destroy(), or target element switch before rAF', () => {
      const firstContainer = document.createElement('div')
      firstContainer.setAttribute('tabindex', '0')
      const secondContainer = document.createElement('div')
      document.body.append(firstContainer, secondContainer)

      const targetRef = shallowRef<HTMLElement | undefined>(firstContainer)
      const tabIndexInclude = createInstance(targetRef)

      tabIndexInclude.goTo()
      expect(firstContainer.getAttribute('tabindex')).toBe('-1')

      targetRef.value = secondContainer
      tabIndexInclude.goTo()
      expect(firstContainer.getAttribute('tabindex')).toBe('0')
      expect(secondContainer.getAttribute('tabindex')).toBe('-1')

      tabIndexInclude.reset()
      expect(secondContainer.hasAttribute('tabindex')).toBe(false)

      tabIndexInclude.goTo()
      expect(secondContainer.getAttribute('tabindex')).toBe('-1')
      tabIndexInclude.destroy()
      expect(secondContainer.hasAttribute('tabindex')).toBe(false)
    })

    it('should respect active=false and activeOpen=false gates', () => {
      const inactiveInstance = createInstance(ref(parentElement), () => false)
      inactiveInstance.goTo()
      expect(document.activeElement).not.toBe(buttonFirst)

      const closedOpenInstance = createInstance(ref(parentElement), () => true, () => false)
      closedOpenInstance.goTo()
      expect(document.activeElement).not.toBe(buttonFirst)
    })

    it('should stop keydown listener and clear oldElement when active() transitions to false before reset()', () => {
      let isActive = true
      const previousButton = document.createElement('button')
      document.body.appendChild(previousButton)
      previousButton.focus()

      const tabIndexInclude = createInstance(ref(parentElement), () => isActive)
      tabIndexInclude.updateOldElement()
      tabIndexInclude.goTo()

      isActive = false
      buttonSecond.focus()
      const inactiveTabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      const inactivePreventSpy = vi.spyOn(inactiveTabEvent, 'preventDefault')
      document.body.dispatchEvent(inactiveTabEvent)
      expect(inactivePreventSpy).not.toHaveBeenCalled()

      tabIndexInclude.reset()
      document.body.focus()
      vi.runAllTimers()
      expect(document.activeElement).not.toBe(previousButton)

      isActive = true
      buttonSecond.focus()
      const afterResetTabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      const afterResetPreventSpy = vi.spyOn(afterResetTabEvent, 'preventDefault')
      document.body.dispatchEvent(afterResetTabEvent)
      expect(afterResetPreventSpy).not.toHaveBeenCalled()
    })

    it('should cancel pending frameReset on rapid reopen via updateOldElement() before delayed goTo() or when activeOpen is false', () => {
      const triggerButton = document.createElement('button')
      document.body.appendChild(triggerButton)
      triggerButton.focus()

      const tabIndexInclude = createInstance(ref(parentElement), () => true, () => false, () => true)
      tabIndexInclude.updateOldElement()
      tabIndexInclude.reset()

      triggerButton.focus()
      tabIndexInclude.updateOldElement()
      triggerButton.blur()
      vi.runAllTimers()

      expect(document.activeElement).toBe(document.body)

      tabIndexInclude.goTo()
      tabIndexInclude.reset()
      vi.runAllTimers()

      expect(document.activeElement).toBe(triggerButton)
    })

    it('should cancel pending frameReset on rapid reopen via goTo() and preserve oldElement', () => {
      const triggerButton = document.createElement('button')
      document.body.appendChild(triggerButton)
      triggerButton.focus()

      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.updateOldElement()
      tabIndexInclude.goTo()

      tabIndexInclude.reset()
      tabIndexInclude.goTo()
      vi.runAllTimers()

      expect(document.activeElement).toBe(buttonFirst)

      buttonFirst.remove()
      buttonSecond.remove()
      tabIndexInclude.reset()
      vi.runAllTimers()

      expect(document.activeElement).toBe(triggerButton)
    })

    it('should skip restoring focus to oldElement on reset() when activeClose returns false, while stopping Tab listener', () => {
      const previousButton = document.createElement('button')
      document.body.appendChild(previousButton)
      previousButton.focus()

      const tabIndexInclude = createInstance(ref(parentElement), () => true, () => true, () => false)
      tabIndexInclude.updateOldElement()
      tabIndexInclude.goTo()

      const fallbackButton = document.createElement('button')
      document.body.appendChild(fallbackButton)
      fallbackButton.focus()
      document.body.removeChild(fallbackButton)

      tabIndexInclude.reset()
      vi.runAllTimers()

      expect(document.activeElement).not.toBe(previousButton)

      buttonSecond.focus()
      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      const preventDefaultSpy = vi.spyOn(tabEvent, 'preventDefault')
      document.body.dispatchEvent(tabEvent)
      expect(preventDefaultSpy).not.toHaveBeenCalled()
    })
  })

  describe('Lifecycle cleanup, instance isolation & SSR safety', () => {
    it('should cancel pending rAF focus restoration when destroy() or onUnmounted() is called', () => {
      const previousButton = document.createElement('button')
      document.body.appendChild(previousButton)
      previousButton.focus()

      const tabIndexInclude = createInstance(ref(parentElement))
      tabIndexInclude.updateOldElement()
      tabIndexInclude.goTo()

      const fallbackButton = document.createElement('button')
      document.body.appendChild(fallbackButton)
      fallbackButton.focus()
      document.body.removeChild(fallbackButton)

      tabIndexInclude.reset()
      tabIndexInclude.onUnmounted()
      vi.runAllTimers()

      expect(document.activeElement).not.toBe(previousButton)

      buttonSecond.focus()
      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      const preventSpy = vi.spyOn(tabEvent, 'preventDefault')
      document.body.dispatchEvent(tabEvent)
      expect(preventSpy).not.toHaveBeenCalled()
    })

    it('should keep state isolated across independent TabIndexInclude instances', () => {
      const secondContainer = document.createElement('div')
      const secondContainerButton = document.createElement('button')
      secondContainer.appendChild(secondContainerButton)
      document.body.appendChild(secondContainer)

      const firstInstance = createInstance(ref(parentElement))
      const secondInstance = createInstance(ref(secondContainer))

      expect(firstInstance.findFirstElement()).toBe(buttonFirst)
      expect(secondInstance.findFirstElement()).toBe(secondContainerButton)

      firstInstance.goTo()
      expect(document.activeElement).toBe(buttonFirst)

      secondInstance.goTo()
      expect(document.activeElement).toBe(secondContainerButton)

      firstInstance.destroy()
      secondContainerButton.focus()
      const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
      const preventSpy = vi.spyOn(tabEvent, 'preventDefault')
      document.body.dispatchEvent(tabEvent)
      expect(preventSpy).toHaveBeenCalledTimes(1)
    })

    it('should operate safely without errors or element lookups in non-DOM (SSR) runtime', () => {
      vi.mocked(functional.isDomRuntime).mockReturnValue(false)
      const elementGetter = vi.fn(() => parentElement)
      const tabIndexInclude = createInstance(elementGetter)

      expect(() => tabIndexInclude.updateOldElement()).not.toThrow()
      expect(() => tabIndexInclude.goTo()).not.toThrow()
      expect(() => tabIndexInclude.reset()).not.toThrow()
      expect(() => tabIndexInclude.onUnmounted()).not.toThrow()
      expect(elementGetter).not.toHaveBeenCalled()
    })
  })

  describe('control as a fallback for the focus return', () => {
    const save = (control?: () => HTMLElement) => {
      const instance = createInstance(ref(parentElement), () => true, () => true, () => true, control && (() => [control()]))
      instance.updateOldElement()
      return (instance as unknown as { oldElement?: Element }).oldElement
    }

    const createControl = (content: string): HTMLElement => {
      const control = document.body.appendChild(document.createElement('div'))
      control.innerHTML = content
      return control
    }

    it('should save the focusable element of the control when the focus is on the body', () => {
      const control = createControl('<span>arrow</span><input style="opacity: 0">')

      expect(save(() => control)).toBe(control.querySelector('input'))
      control.remove()
    })

    it('should skip a control without focusable elements', () => {
      const value = createControl('<span>value</span>')
      const input = createControl('<input>').querySelector('input')!
      const instance = createInstance(ref(parentElement), () => true, () => true, () => true, () => [value, input])
      instance.updateOldElement()

      expect((instance as unknown as { oldElement?: Element }).oldElement).toBe(input)
      value.remove()
      input.parentElement?.remove()
    })

    it('should keep the focused element', () => {
      const control = createControl('<input>')
      const other = createControl('<button>other</button>').querySelector('button')!
      other.focus()

      expect(save(() => control)).toBe(other)
      control.remove()
      other.parentElement?.remove()
    })

    it('should keep the body without a control or a focusable element in it', () => {
      const control = createControl('<input disabled><span>text</span>')

      expect(save()).toBe(document.body)
      expect(save(() => control)).toBe(document.body)
      control.remove()
    })
  })
})
