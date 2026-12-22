// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest'
import { ref } from 'vue'
import { WindowElement } from '../WindowElement'
import type { WindowClassesData } from '../WindowClassesData'
import type { WindowProps } from '../props'

describe('WindowElement', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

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
    const windowElement = new WindowElement({} as WindowProps, elementRef, () => mockClasses)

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

    const windowElement = new WindowElement({} as WindowProps, ref(undefined), () => mockClasses)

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

    const windowElement = new WindowElement({} as WindowProps, ref(mainElement), () => mockClasses)

    expect(windowElement.getTypeBody()).toBe('--STATIC--')
    expect(windowElement.getTypeBody(explicitElement)).toBe('--MENU--')
  })

  it('should check menu body types via isMenuType with props.adaptive fallback scoped to main element', () => {
    const mainElement = document.createElement('div')
    const foreignElement = document.createElement('div')
    const mockClasses = {} as unknown as WindowClassesData
    let mainType = ''
    let foreignType = ''

    vi.spyOn(window, 'getComputedStyle').mockImplementation(target => ({
      getPropertyValue: (property: string) => {
        if (property !== '--sys-type-body') {
          return ''
        }

        return target === foreignElement ? foreignType : mainType
      }
    }) as CSSStyleDeclaration)

    const props: WindowProps = { adaptive: 'menu' }
    const windowElement = new WindowElement(props, ref(mainElement), () => mockClasses)

    // Empty computed CSS token falls back to props.adaptive ONLY for main element
    expect(windowElement.isMenuType()).toBe(true)
    expect(windowElement.isMenuType(mainElement, true)).toBe(true)
    expect(windowElement.isMenuType(foreignElement, false)).toBe(false)
    expect(windowElement.isMenuType(foreignElement, true)).toBe(false)

    // adaptive='menuWindow' matches only when includeMenuWindow is true
    props.adaptive = 'menuWindow'
    expect(windowElement.isMenuType()).toBe(false)
    expect(windowElement.isMenuType(undefined, true)).toBe(true)

    // Non-empty computed CSS token overrides props.adaptive
    props.adaptive = 'menu'
    mainType = '--MENU-WINDOW--'
    expect(windowElement.isMenuType()).toBe(false)
    expect(windowElement.isMenuType(undefined, true)).toBe(true)

    // Foreign element with computed token still resolves accurately
    foreignType = '--MENU--'
    expect(windowElement.isMenuType(foreignElement)).toBe(true)

    // Missing main element always returns false
    const missingMainElement = new WindowElement({ adaptive: 'menu' }, ref(undefined), () => mockClasses)
    expect(missingMainElement.isMenuType()).toBe(false)
  })

  it('should check static body type via isStaticType with props.adaptive fallback', () => {
    const mainElement = document.createElement('div')
    const foreignElement = document.createElement('div')
    const mockClasses = {} as unknown as WindowClassesData
    let mainType = ''

    vi.spyOn(window, 'getComputedStyle').mockImplementation(target => ({
      getPropertyValue: (property: string) => (
        property === '--sys-type-body' && target === mainElement ? mainType : ''
      )
    }) as CSSStyleDeclaration)

    const props: WindowProps = { adaptive: 'static' }
    const windowElement = new WindowElement(props, ref(mainElement), () => mockClasses)

    // Fallback matches main element only
    expect(windowElement.isStaticType()).toBe(true)
    expect(windowElement.isStaticType(foreignElement)).toBe(false)

    // Non-empty CSS overrides props.adaptive
    mainType = '--POPUP--'
    expect(windowElement.isStaticType()).toBe(false)

    // Computed --STATIC-- matches even when adaptive prop differs
    props.adaptive = 'modal'
    mainType = '--STATIC--'
    expect(windowElement.isStaticType()).toBe(true)
  })
})
