// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import { ref } from 'vue'
import { WindowElement } from '../WindowElement'
import type { WindowClassesData } from '../WindowClassesData'

describe('WindowElement', () => {
  it('should delegate queries to classes data helper and element ref', () => {
    const mainElement = document.createElement('div')
    const controlElement = document.createElement('button')
    const bodyElement = document.createElement('div')
    const contextElement = document.createElement('div')

    vi.spyOn(controlElement, 'getBoundingClientRect').mockReturnValue({
      width: 100
    } as DOMRect)
    vi.spyOn(bodyElement, 'getBoundingClientRect').mockReturnValue({
      height: 200
    } as DOMRect)

    const mockClasses = {
      findControl: vi.fn().mockReturnValue(controlElement),
      findBody: vi.fn().mockReturnValue(bodyElement),
      findBodyContext: vi.fn().mockReturnValue(contextElement)
    } as unknown as WindowClassesData

    const elementRef = ref<HTMLDivElement | undefined>(undefined)
    const windowElement = new WindowElement(elementRef, () => mockClasses)

    // Initially undefined element ref
    expect(windowElement.isMain()).toBe(false)
    expect(windowElement.getMain()).toBeUndefined()
    expect(windowElement.getElement()).toBe(elementRef)

    // Assign main element
    elementRef.value = mainElement

    expect(windowElement.isMain()).toBe(true)
    expect(windowElement.getMain()).toBe(mainElement)
    expect(windowElement.getElement().value).toBe(mainElement)
    expect(windowElement.getControl()).toBe(controlElement)
    expect(windowElement.getControlRect()?.width).toBe(100)
    expect(windowElement.getBody()).toBe(bodyElement)
    expect(windowElement.getBodyRect()?.height).toBe(200)
    expect(windowElement.getBodyContext()).toBe(contextElement)
  })

  it('should return undefined rects if elements are missing', () => {
    const mockClasses = {
      findControl: vi.fn().mockReturnValue(undefined),
      findBody: vi.fn().mockReturnValue(undefined)
    } as unknown as WindowClassesData

    const windowElement = new WindowElement(ref(undefined), () => mockClasses)

    expect(windowElement.getControlRect()).toBeUndefined()
    expect(windowElement.getBodyRect()).toBeUndefined()
    expect(windowElement.getTypeBody()).toBe('')
  })

  it('should read trimmed --sys-type-body value for main or explicit element', () => {
    const mainElement = document.createElement('div')
    const explicitElement = document.createElement('div')
    const mockClasses = {} as unknown as WindowClassesData

    vi.spyOn(window, 'getComputedStyle').mockImplementation(target => ({
      getPropertyValue: (property: string) => {
        if (property !== '--sys-type-body') {
          return ''
        }

        return target === explicitElement ? '  --MENU--  ' : '  --STATIC--  '
      }
    }) as CSSStyleDeclaration)

    const windowElement = new WindowElement(ref(mainElement), () => mockClasses)

    expect(windowElement.getTypeBody()).toBe('--STATIC--')
    expect(windowElement.getTypeBody(explicitElement)).toBe('--MENU--')
  })
})
