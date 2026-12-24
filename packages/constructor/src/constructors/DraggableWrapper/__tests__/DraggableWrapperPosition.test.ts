// @vitest-environment jsdom
import { afterEach, describe, it, expect, vi } from 'vitest'
import * as functionalBasic from '@dxtmisha/functional-basic'

import type { DraggableWrapperClassesData } from '../DraggableWrapperClassesData'
import type { DraggableWrapperClient } from '../DraggableWrapperClient'
import type { DraggableWrapperEmit } from '../DraggableWrapperEmit'
import type { DraggableWrapperItem } from '../DraggableWrapperItem'
import { DraggableWrapperPosition } from '../DraggableWrapperPosition'
import type { DraggableWrapperSquare } from '../DraggableWrapperSquare'

describe('DraggableWrapperPosition', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createMockClasses = (options: {
    findItem?: HTMLElement
    wrapper?: HTMLElement
    isDrop?: boolean
    isPosition?: boolean
    isReturn?: boolean
  } = {}) => ({
    getId: () => 'draggable-wrapper--test',
    findItemByPoints: vi.fn(() => options.findItem),
    getElement: vi.fn(() => options.wrapper),
    isDrop: vi.fn((element: HTMLElement) => options.isDrop ?? element.classList.contains('is-drop')),
    isPosition: vi.fn((element: HTMLElement) => options.isPosition ?? element.classList.contains('is-pos')),
    isReturn: vi.fn((element: HTMLElement) => options.isReturn ?? element.classList.contains('is-ret')),
    getList: () => ({
      active: 'item-active',
      selection: 'item-sel',
      selectionMore: 'item-sel-more',
      return: 'item-ret',
      dropActive: 'drop-active'
    })
  })

  const createMockItem = () => {
    let activeElement: HTMLElement | undefined
    let goElement: HTMLElement | undefined
    const itemsList: HTMLElement[] = []

    return {
      getActive: () => ({
        is: () => Boolean(activeElement),
        get: () => activeElement,
        set: (element?: HTMLElement) => { activeElement = element }
      }),
      getGo: () => ({
        is: () => Boolean(goElement),
        get: () => goElement,
        set: (element?: HTMLElement) => { goElement = element },
        reset: () => { goElement = undefined },
        isByItem: (element: HTMLElement) => element !== goElement
      }),
      get: () => (activeElement ? [activeElement, ...itemsList] : itemsList),
      reset: vi.fn(() => {
        activeElement = undefined
        goElement = undefined
      })
    }
  }

  const createMockClient = () => {
    let hasDropState = false

    return {
      hasDrop: vi.fn(() => hasDropState),
      setDrop: vi.fn((value: boolean) => { hasDropState = value }),
      set: vi.fn().mockReturnThis(),
      update: vi.fn(),
      reset: vi.fn(() => { hasDropState = false })
    }
  }

  const createMockEmit = () => ({
    on: vi.fn(),
    flush: vi.fn()
  })

  const createMockSquare = (squareElement?: HTMLElement) => ({
    getElement: () => squareElement,
    prepare: vi.fn(),
    reset: vi.fn()
  })

  const createPosition = (
    mockClasses: ReturnType<typeof createMockClasses>,
    mockClient: ReturnType<typeof createMockClient>,
    mockEmit: ReturnType<typeof createMockEmit>,
    mockItem: ReturnType<typeof createMockItem>,
    mockSquare: ReturnType<typeof createMockSquare>
  ) => new DraggableWrapperPosition(
    () => mockClasses as unknown as DraggableWrapperClassesData,
    () => mockClient as unknown as DraggableWrapperClient,
    () => mockEmit as unknown as DraggableWrapperEmit,
    () => mockItem as unknown as DraggableWrapperItem,
    () => mockSquare as unknown as DraggableWrapperSquare
  )

  describe('Standard functional requirements (Happy path)', () => {
    it('should update drop target when hovered over drop element', () => {
      const dropEl = document.createElement('div')
      dropEl.classList.add('is-drop')

      const mockClasses = createMockClasses({ findItem: dropEl })
      const mockItem = createMockItem()
      const mockClient = createMockClient()
      const mockSquare = createMockSquare()
      const mockEmit = createMockEmit()

      const position = createPosition(mockClasses, mockClient, mockEmit, mockItem, mockSquare)

      position.update({ x: 50, y: 50 })

      expect(dropEl.classList.contains('drop-active')).toBe(true)
      expect(mockItem.getGo().get()).toBe(dropEl)
      expect(mockClient.setDrop).toHaveBeenCalledWith(true)
      expect(mockSquare.prepare).toHaveBeenCalledTimes(1)
      expect(mockSquare.prepare).toHaveBeenCalledWith()

      // Repeated update over the same drop element must not redundantly reset/re-add dropActive
      mockClient.setDrop.mockClear()
      position.update({ x: 52, y: 52 })
      expect(dropEl.classList.contains('drop-active')).toBe(true)
      expect(mockClient.setDrop).not.toHaveBeenCalled()
    })

    it('should update position target when hovered over sortable position element', () => {
      const posEl = document.createElement('div')
      posEl.classList.add('is-pos')

      const mockClasses = createMockClasses({ findItem: posEl })
      const mockItem = createMockItem()
      const mockClient = createMockClient()
      const mockSquare = createMockSquare()
      const mockEmit = createMockEmit()

      const position = createPosition(mockClasses, mockClient, mockEmit, mockItem, mockSquare)

      position.update({ x: 50, y: 50 })

      expect(mockSquare.prepare).toHaveBeenCalledWith(posEl)
      expect(mockItem.getGo().get()).toBe(posEl)
    })

    it('should reset position when cursor moves outside the wrapper', () => {
      const wrapperEl = document.createElement('div')
      const mockClasses = createMockClasses({ findItem: undefined, wrapper: wrapperEl })
      const mockItem = createMockItem()
      const mockSquare = createMockSquare()

      const spy = vi.spyOn(functionalBasic, 'domElementsFromPoint').mockReturnValue([])

      const position = createPosition(mockClasses, createMockClient(), createMockEmit(), mockItem, mockSquare)

      position.update({ x: 999, y: 999 })
      expect(mockSquare.prepare).toHaveBeenCalled()

      spy.mockRestore()
    })

    it('should complete drop on stop() when hovering over active drop target', () => {
      const activeEl = document.createElement('div')
      const dropEl = document.createElement('div')
      dropEl.classList.add('is-drop')

      const mockClasses = createMockClasses()
      const mockItem = createMockItem()
      mockItem.getActive().set(activeEl)
      mockItem.getGo().set(dropEl)

      const mockClient = createMockClient()
      mockClient.hasDrop.mockReturnValue(true)

      const mockEmit = createMockEmit()
      const mockSquare = createMockSquare()

      const position = createPosition(mockClasses, mockClient, mockEmit, mockItem, mockSquare)

      position.stop()

      expect(mockEmit.on).toHaveBeenCalledTimes(1)
      expect(mockItem.reset).toHaveBeenCalledTimes(1)
      expect(mockClient.reset).toHaveBeenCalledTimes(1)
    })

    it('should initiate returnActive animation on stop() when not dropping', () => {
      const activeEl = document.createElement('div')
      const wrapperEl = document.createElement('div')
      const squareEl = document.createElement('div')

      wrapperEl.getBoundingClientRect = () => ({ left: 0, top: 0 } as DOMRect)
      squareEl.getBoundingClientRect = () => ({ left: 50, top: 50 } as DOMRect)

      const mockClasses = createMockClasses({ wrapper: wrapperEl })
      const mockItem = createMockItem()
      mockItem.getActive().set(activeEl)

      const mockClient = createMockClient()
      const mockSquare = createMockSquare(squareEl)

      const position = createPosition(mockClasses, mockClient, createMockEmit(), mockItem, mockSquare)

      position.stop()

      expect(mockClient.update).toHaveBeenCalledWith(50, 50)
      expect(activeEl.classList.contains('item-ret')).toBe(true)
    })
  })

  describe('Boundary values and edge cases', () => {
    it('should do nothing on stop() if no active element exists', () => {
      const mockItem = createMockItem()
      const mockClient = createMockClient()
      const position = createPosition(createMockClasses(), mockClient, createMockEmit(), mockItem, createMockSquare())

      position.stop()
      expect(mockClient.update).not.toHaveBeenCalled()
    })

    it('should insert items into DOM on reset() when active was in return state and sorting element', () => {
      const parent = document.createElement('div')
      const squareEl = document.createElement('div')
      parent.appendChild(squareEl)

      const activeEl = document.createElement('div')
      activeEl.classList.add('item-ret')

      const mockClasses = createMockClasses({ isReturn: true })
      const mockItem = createMockItem()
      mockItem.getActive().set(activeEl)
      mockItem.getGo().set(document.createElement('div'))

      const mockSquare = createMockSquare(squareEl)
      const mockEmit = createMockEmit()

      const position = createPosition(mockClasses, createMockClient(), mockEmit, mockItem, mockSquare)

      position.reset(false)

      expect(mockEmit.on).toHaveBeenCalled()
      expect(parent.firstChild).toBe(activeEl)
    })

    it('should abort drag session cleanly without emitting events or starting return transition', () => {
      const activeElement = document.createElement('div')
      activeElement.classList.add('item-active', 'item-sel', 'item-sel-more', 'item-ret')
      const dropElement = document.createElement('div')
      dropElement.classList.add('is-drop', 'drop-active')

      const mockClasses = createMockClasses()
      const mockItem = createMockItem()
      mockItem.getActive().set(activeElement)
      mockItem.getGo().set(dropElement)

      const mockClient = createMockClient()
      mockClient.hasDrop.mockReturnValue(true)
      const mockEmit = createMockEmit()
      const mockSquare = createMockSquare()

      const position = createPosition(mockClasses, mockClient, mockEmit, mockItem, mockSquare)

      position.abort()

      expect(mockEmit.on).not.toHaveBeenCalled()
      expect(dropElement.classList.contains('drop-active')).toBe(false)
      expect(mockSquare.reset).toHaveBeenCalledTimes(1)
      expect(activeElement.classList.contains('item-active')).toBe(false)
      expect(activeElement.classList.contains('item-sel')).toBe(false)
      expect(activeElement.classList.contains('item-sel-more')).toBe(false)
      expect(activeElement.classList.contains('item-ret')).toBe(false)
      expect(mockItem.reset).toHaveBeenCalledTimes(1)
      expect(mockClient.reset).toHaveBeenCalledTimes(1)
    })

    it('should skip redundant domElementsFromPoint lookup when findItemByPoints already matched', () => {
      const positionElement = document.createElement('div')
      positionElement.classList.add('is-pos')
      const spy = vi.spyOn(functionalBasic, 'domElementsFromPoint')

      const position = createPosition(
        createMockClasses({ findItem: positionElement }),
        createMockClient(),
        createMockEmit(),
        createMockItem(),
        createMockSquare()
      )

      position.update({ x: 10, y: 10 })
      expect(spy).not.toHaveBeenCalled()
    })

    it('should finalize in-flight return transition even if return class was externally removed and flush emit', () => {
      const parentElement = document.createElement('div')
      const squareElement = document.createElement('div')
      const wrapperElement = document.createElement('div')
      const activeElement = document.createElement('div')
      const targetElement = document.createElement('div')
      parentElement.appendChild(squareElement)

      wrapperElement.getBoundingClientRect = () => ({ left: 0, top: 0 } as DOMRect)
      squareElement.getBoundingClientRect = () => ({ left: 20, top: 30 } as DOMRect)

      const mockClasses = createMockClasses({ wrapper: wrapperElement, isReturn: false })
      const mockItem = createMockItem()
      mockItem.getActive().set(activeElement)
      mockItem.getGo().set(targetElement)

      const mockClient = createMockClient()
      const mockEmit = createMockEmit()
      const mockSquare = createMockSquare(squareElement)

      const position = createPosition(mockClasses, mockClient, mockEmit, mockItem, mockSquare)

      // Enter returning state via stop()
      position.stop()
      expect(activeElement.classList.contains('item-ret')).toBe(true)

      // Simulate external class removal before finalize()
      activeElement.classList.remove('item-ret')
      position.finalize()

      expect(mockEmit.on).toHaveBeenCalledTimes(1)
      expect(mockEmit.flush).toHaveBeenCalledTimes(1)
      expect(parentElement.firstChild).toBe(activeElement)
      expect(mockItem.reset).toHaveBeenCalledTimes(1)

      // Subsequent finalize when idle still flushes any pending emit safely without re-resetting
      position.finalize()
      expect(mockEmit.flush).toHaveBeenCalledTimes(2)
      expect(mockItem.reset).toHaveBeenCalledTimes(1)
    })

    it('should resolve enclosing drop zone when an inner non-target item is under pointer and restore square on leaving drop zone', () => {
      const wrapperEl = document.createElement('div')
      const activeEl = document.createElement('div')
      const zoneEl = document.createElement('div')
      zoneEl.classList.add('draggable-wrapper--test', 'is-drop')
      const innerItemEl = document.createElement('div')
      innerItemEl.classList.add('draggable-wrapper--test')
      zoneEl.appendChild(innerItemEl)
      wrapperEl.appendChild(zoneEl)

      const mockClasses = createMockClasses({ findItem: innerItemEl, wrapper: wrapperEl })
      const mockItem = createMockItem()
      mockItem.getActive().set(activeEl)
      const mockClient = createMockClient()
      const mockSquare = createMockSquare()

      const spy = vi.spyOn(functionalBasic, 'domElementsFromPoint')
        .mockReturnValueOnce([innerItemEl, zoneEl, wrapperEl])
        .mockReturnValueOnce([wrapperEl])

      const position = createPosition(mockClasses, mockClient, createMockEmit(), mockItem, mockSquare)

      position.update({ x: 50, y: 50 })
      expect(zoneEl.classList.contains('drop-active')).toBe(true)
      expect(mockItem.getGo().get()).toBe(zoneEl)
      expect(mockClient.hasDrop()).toBe(true)
      expect(mockSquare.prepare).toHaveBeenCalledWith()

      // Moving off the drop zone onto empty space inside wrapper must clear drop and restore square
      mockClasses.findItemByPoints.mockReturnValueOnce(undefined)
      position.update({ x: 5, y: 5 })
      expect(zoneEl.classList.contains('drop-active')).toBe(false)
      expect(mockClient.hasDrop()).toBe(false)
      expect(mockSquare.prepare).toHaveBeenLastCalledWith(activeEl, true)

      spy.mockRestore()
    })
  })
})
