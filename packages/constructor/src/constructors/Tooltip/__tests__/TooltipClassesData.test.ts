// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, beforeEach, afterEach, vi } from 'vitest'
import * as functional from '@dxtmisha/functional'
import { DesignName } from '@dxtmisha/functional'
import { TooltipClassesData } from '../TooltipClassesData'

describe('TooltipClassesData', () => {
  let classesData: TooltipClassesData
  const naming = new DesignName('d1.tooltip')

  beforeEach(() => {
    classesData = new TooltipClassesData(naming)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should generate unique id and idItem values', () => {
      const id = classesData.getId()
      const idItem = classesData.getIdItem()

      expect(id.startsWith('tooltip--')).toBe(true)
      expect(idItem).toBe(`${id}-item`)
      expect(idItem).not.toBe(id)

      const otherClassesData = new TooltipClassesData(naming)
      expect(otherClassesData.getId()).not.toBe(id)
      expect(otherClassesData.getIdItem()).not.toBe(idItem)
    })

    it('should return correct control class name, full control value, and selector', () => {
      expect(classesData.getClassControl()).toBe(`${naming.getName()}__control`)
      expect(classesData.getControl()).toBe(`${naming.getName()}__control ${classesData.getId()}`)
      expect(classesData.getSelectorControl()).toBe(`.${naming.getName()}__control.${classesData.getId()}`)
    })

    it('should preserve exact return types', () => {
      expectTypeOf(classesData.getClassControl()).toEqualTypeOf<string>()
      expectTypeOf(classesData.getControl()).toEqualTypeOf<string>()
      expectTypeOf(classesData.getId()).toEqualTypeOf<string>()
      expectTypeOf(classesData.getIdItem()).toEqualTypeOf<string>()
      expectTypeOf(classesData.getSelectorControl()).toEqualTypeOf<string>()
      expectTypeOf(classesData.findControl()).toEqualTypeOf<HTMLElement | undefined>()
      expectTypeOf(classesData.findControlByTarget(null)).toEqualTypeOf<HTMLElement | undefined>()
    })
  })

  describe('DOM lookup, instance isolation, and target boundaries', () => {
    it('should find control element in the document even with extra classes or return undefined when missing', () => {
      expect(classesData.findControl()).toBeUndefined()

      const controlElement = document.createElement('div')
      controlElement.className = `extra-class ${classesData.getControl()} another-class`
      document.body.appendChild(controlElement)

      expect(classesData.findControl()).toBe(controlElement)
    })

    it('should isolate control lookups between separate TooltipClassesData instances', () => {
      const otherClassesData = new TooltipClassesData(naming)

      const firstControl = document.createElement('div')
      firstControl.className = classesData.getControl()
      const secondControl = document.createElement('div')
      secondControl.className = otherClassesData.getControl()

      document.body.appendChild(firstControl)
      document.body.appendChild(secondControl)

      expect(classesData.findControl()).toBe(firstControl)
      expect(otherClassesData.findControl()).toBe(secondControl)
      expect(classesData.findControlByTarget(secondControl)).toBeUndefined()
      expect(otherClassesData.findControlByTarget(firstControl)).toBeUndefined()
    })

    it('should find control by direct element, nested HTML child, or nested SVG element', () => {
      const controlElement = document.createElement('div')
      controlElement.className = classesData.getControl()

      const nestedChild = document.createElement('span')
      const nestedSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      controlElement.appendChild(nestedChild)
      controlElement.appendChild(nestedSvg)
      document.body.appendChild(controlElement)

      expect(classesData.findControlByTarget(controlElement)).toBe(controlElement)
      expect(classesData.findControlByTarget(nestedChild)).toBe(controlElement)
      expect(classesData.findControlByTarget(nestedSvg)).toBe(controlElement)
    })

    it('should safely ignore nullish, non-Element, and unrelated targets', () => {
      expect(classesData.findControlByTarget()).toBeUndefined()
      expect(classesData.findControlByTarget(null)).toBeUndefined()
      expect(classesData.findControlByTarget(undefined)).toBeUndefined()
      expect(classesData.findControlByTarget(window)).toBeUndefined()
      expect(classesData.findControlByTarget(document.createTextNode('text'))).toBeUndefined()

      const unrelated = document.createElement('div')
      document.body.appendChild(unrelated)
      expect(classesData.findControlByTarget(unrelated)).toBeUndefined()
    })
  })

  describe('findFocusableControl', () => {
    it('should return the first or the last element of the control that can receive the focus', () => {
      const control = document.createElement('div')
      control.className = classesData.getControl()
      control.innerHTML = '<input><button></button><button disabled></button><input type="hidden">'
        + '<button style="display: none"></button><button tabindex="-1"></button>'
      document.body.appendChild(control)

      control.querySelectorAll('button').forEach((button) => {
        button.checkVisibility = () => button.style.display !== 'none'
      })

      expect(classesData.findFocusableControl()).toBe(control.querySelector('input'))
      expect(classesData.findFocusableControl(true)).toBe(control.querySelector('button'))
    })

    it('should return the control itself when nothing inside it can receive the focus', () => {
      const control = document.createElement('button')
      control.className = classesData.getControl()
      document.body.appendChild(control)

      expect(classesData.findFocusableControl()).toBe(control)
      expect(classesData.findFocusableControl(true)).toBe(control)
    })
  })

  describe('SSR safety and non-DOM runtime behavior', () => {
    it('should return undefined from DOM lookup methods when isDomRuntime() is false', () => {
      const controlElement = document.createElement('div')
      controlElement.className = classesData.getControl()
      document.body.appendChild(controlElement)

      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)

      expect(classesData.findControl()).toBeUndefined()
      expect(classesData.findControlByTarget(controlElement)).toBeUndefined()
    })
  })
})
