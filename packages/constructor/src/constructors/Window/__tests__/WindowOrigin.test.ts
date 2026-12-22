// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ref } from 'vue'
import { WindowElement } from '../WindowElement'
import { WindowOrigin } from '../WindowOrigin'
import type { WindowClassesData } from '../WindowClassesData'
import type { WindowProps } from '../props'

describe('WindowOrigin', () => {
  let mockClient: any
  let mockElement: WindowElement
  let mockPosition: any
  let mockProps: WindowProps
  let mainElement: HTMLDivElement

  beforeEach(() => {
    mainElement = document.createElement('div')
    mockProps = {}
    mockClient = {
      update: vi.fn(),
      is: vi.fn().mockReturnValue(true),
      getShiftX: vi.fn().mockImplementation((value: number) => 50 - value),
      getShiftY: vi.fn().mockImplementation((value: number) => 100 - value)
    }
    const bodyElement = document.createElement('div')
    bodyElement.getBoundingClientRect = () => ({
      left: 20,
      top: 40
    }) as DOMRect

    mockElement = new WindowElement(
      mockProps,
      ref(mainElement),
      () => ({
        findBody: () => bodyElement
      } as unknown as WindowClassesData)
    )
    mockPosition = {
      getX: vi.fn().mockReturnValue(10),
      getY: vi.fn().mockReturnValue(15)
    }

    vi.spyOn(window, 'getComputedStyle').mockImplementation((_element: any) => {
      return {
        getPropertyValue: (property: string) => {
          if (property === '--sys-type-body') {
            return '--POPUP--'
          }
          return ''
        }
      } as any
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should initialize with null styles', () => {
    const origin = new WindowOrigin(() => mockClient, () => mockElement, () => mockPosition)
    expect(origin.getStyleX()).toBeNull()
    expect(origin.getStyleY()).toBeNull()
  })

  it('should set styles to 0px if client is not set', () => {
    mockClient.is.mockReturnValue(false)

    const origin = new WindowOrigin(() => mockClient, () => mockElement, () => mockPosition)
    origin.update()

    expect(origin.getStyleX()).toBe('0px')
    expect(origin.getStyleY()).toBe('0px')
  })

  it('should compute menu origin shift based on body rect if menu computed type matches --MENU--', () => {
    vi.spyOn(window, 'getComputedStyle').mockImplementation(() => ({
      getPropertyValue: () => '--MENU--'
    }) as unknown as CSSStyleDeclaration)

    const origin = new WindowOrigin(() => mockClient, () => mockElement, () => mockPosition)
    origin.update()

    // shiftX = 50 - rect.left (20) = 30
    // shiftY = 100 - rect.top (40) = 60
    expect(origin.getStyleX()).toBe('30px')
    expect(origin.getStyleY()).toBe('60px')
  })

  it('should compute standard popup origin shift based on position if type does not match --MENU--', () => {
    const origin = new WindowOrigin(() => mockClient, () => mockElement, () => mockPosition)
    origin.update()

    // shiftX = 50 - position.getX() (10) = 40
    // shiftY = 100 - position.getY() (15) = 85
    expect(origin.getStyleX()).toBe('40px')
    expect(origin.getStyleY()).toBe('85px')
  })

  it('should fall back to props.adaptive === "menu" when --sys-type-body is empty', () => {
    vi.spyOn(window, 'getComputedStyle').mockImplementation(() => ({
      getPropertyValue: () => ''
    }) as unknown as CSSStyleDeclaration)
    mockProps.adaptive = 'menu'

    const origin = new WindowOrigin(() => mockClient, () => mockElement, () => mockPosition)
    origin.update()

    expect(origin.getStyleX()).toBe('30px')
    expect(origin.getStyleY()).toBe('60px')
  })

  it('should reset coordinate properties to null', () => {
    const origin = new WindowOrigin(() => mockClient, () => mockElement, () => mockPosition)
    origin.update()
    origin.reset()

    expect(origin.getStyleX()).toBeNull()
  })
})
