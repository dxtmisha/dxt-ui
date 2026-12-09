// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MotionFlipElement } from '../MotionFlipElement'
import { MotionFlipItems } from '../MotionFlipItems'

const createElementManager = (
  container?: HTMLElement,
  name = 'd1.motionFlip'
): {
  elementRef: ReturnType<typeof ref<HTMLElement | undefined>>
  manager: MotionFlipElement
} => {
  const elementRef = ref<HTMLElement | undefined>(container)
  return {
    elementRef,
    manager: new MotionFlipElement(elementRef, new DesignName(name))
  }
}

const createRect = (top: number, left: number, width: number, height: number): DOMRect => ({
  top,
  left,
  width,
  height,
  right: left + width,
  bottom: top + height,
  x: left,
  y: top,
  toJSON: () => ({})
})

const createTransitionEvent = (
  propertyName: string,
  target: EventTarget | null
): TransitionEvent => ({
  propertyName,
  target
} as unknown as TransitionEvent)

describe('MotionFlipItems', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Lifecycle)', () => {
    it('should not invoke elementManager getter in constructor', () => {
      const { manager } = createElementManager()
      const managerGetter = vi.fn(() => manager)

      new MotionFlipItems(managerGetter)

      expect(managerGetter).not.toHaveBeenCalled()
    })

    it('should batch all DOM rectangle reads before writing styles during update to avoid layout thrashing', () => {
      const container = document.createElement('div')
      const first = document.createElement('div')
      const second = document.createElement('div')
      container.append(first, second)

      const events: string[] = []

      vi.spyOn(first, 'getBoundingClientRect')
        .mockImplementationOnce(() => createRect(0, 0, 100, 40))
        .mockImplementationOnce(() => {
          events.push('read-first')
          return createRect(50, 0, 100, 40)
        })
      vi.spyOn(second, 'getBoundingClientRect')
        .mockImplementationOnce(() => createRect(50, 0, 100, 40))
        .mockImplementationOnce(() => {
          events.push('read-second')
          return createRect(0, 0, 100, 40)
        })

      const originalSetFirst = first.style.setProperty.bind(first.style)
      vi.spyOn(first.style, 'setProperty').mockImplementation((name, value) => {
        if (name.endsWith('-top')) {
          events.push('write-first')
        }
        originalSetFirst(name, value)
      })

      const originalSetSecond = second.style.setProperty.bind(second.style)
      vi.spyOn(second.style, 'setProperty').mockImplementation((name, value) => {
        if (name.endsWith('-top')) {
          events.push('write-second')
        }
        originalSetSecond(name, value)
      })

      const { manager } = createElementManager(container)
      const items = new MotionFlipItems(() => manager)
      items.init()
      items.update()

      expect(events).toEqual(['read-first', 'read-second', 'write-first', 'write-second'])
      expect(first.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('-50px')
      expect(second.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('50px')
      expect(first.classList.contains('d1-motionFlip__item')).toBe(true)
      expect(second.classList.contains('d1-motionFlip__item')).toBe(true)
    })

    it('should re-capture original sizes on initOriginalSize and preserve tracked items across reset -> update cycles', () => {
      const container = document.createElement('div')
      const child = document.createElement('div')
      container.append(child)

      vi.spyOn(child, 'getBoundingClientRect')
        .mockReturnValueOnce(createRect(0, 0, 100, 40))
        .mockReturnValueOnce(createRect(20, 10, 120, 60))
        .mockReturnValueOnce(createRect(40, 20, 120, 60))
        .mockReturnValueOnce(createRect(60, 20, 120, 60))

      const { manager } = createElementManager(container)
      const items = new MotionFlipItems(() => manager)

      items.init()
      items.initOriginalSize()
      items.update()

      expect(child.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('-20px')
      expect(child.classList.contains('d1-motionFlip__item')).toBe(true)

      items.reset()
      expect(child.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('')
      expect(child.classList.contains('d1-motionFlip__item')).toBe(false)

      // Subsequent update after reset must still work using preserved item wrappers (used by MotionFlipAction.go)
      items.update()
      expect(child.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('-40px')
      expect(child.classList.contains('d1-motionFlip__item')).toBe(true)
    })

    it('should reset only the matching item when transform transitionend fires on its direct child', () => {
      const container = document.createElement('div')
      const firstItem = document.createElement('div')
      const firstInner = document.createElement('div')
      const secondItem = document.createElement('div')
      const secondInner = document.createElement('div')
      firstItem.append(firstInner)
      secondItem.append(secondInner)
      container.append(firstItem, secondItem)

      vi.spyOn(firstItem, 'getBoundingClientRect').mockReturnValue(createRect(10, 10, 80, 40))
      vi.spyOn(secondItem, 'getBoundingClientRect').mockReturnValue(createRect(60, 10, 80, 40))

      const { manager } = createElementManager(container)
      const items = new MotionFlipItems(() => manager)
      items.init()
      items.update()

      expect(items.resetItem(createTransitionEvent('transform', firstInner))).toBe(true)
      expect(firstItem.classList.contains('d1-motionFlip__item')).toBe(false)
      expect(firstItem.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('')
      expect(secondItem.classList.contains('d1-motionFlip__item')).toBe(true)
      expect(secondItem.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('0px')
    })

    it('should cancel out page and container scroll offsets across init and update while reading container rect once per batch', () => {
      const container = document.createElement('div')
      const first = document.createElement('div')
      const second = document.createElement('div')
      container.append(first, second)

      let scrollY = 0
      const containerRectSpy = vi.spyOn(container, 'getBoundingClientRect')
        .mockImplementation(() => createRect(1500 - scrollY, 20, 400, 200))
      vi.spyOn(first, 'getBoundingClientRect')
        .mockImplementationOnce(() => createRect(1500 - scrollY, 20, 100, 40))
        .mockImplementationOnce(() => createRect(1560 - scrollY, 20, 100, 40))
      vi.spyOn(second, 'getBoundingClientRect')
        .mockImplementationOnce(() => createRect(1560 - scrollY, 20, 100, 40))
        .mockImplementationOnce(() => createRect(1500 - scrollY, 20, 100, 40))

      const { manager } = createElementManager(container)
      const items = new MotionFlipItems(() => manager)

      items.init()
      expect(containerRectSpy).toHaveBeenCalledTimes(1)

      // Scroll viewport down by 1400px before DOM swap
      scrollY = 1400
      items.update()
      expect(containerRectSpy).toHaveBeenCalledTimes(2)

      expect(first.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('-60px')
      expect(second.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('60px')
      expect(first.style.getPropertyValue('--d1-motionFlip-sys-left')).toBe('0px')
      expect(second.style.getPropertyValue('--d1-motionFlip-sys-left')).toBe('0px')
    })

    it('should preserve exact method signatures and return types', () => {
      const { manager } = createElementManager()
      const items = new MotionFlipItems(() => manager)

      expectTypeOf(items.update()).toEqualTypeOf<void>()
      expectTypeOf(items.reset()).toEqualTypeOf<void>()
      expectTypeOf(items.init()).toEqualTypeOf<void>()
      expectTypeOf(items.initOriginalSize()).toEqualTypeOf<void>()
      expectTypeOf(items.resetItem).parameters.toEqualTypeOf<[TransitionEvent]>()
      expectTypeOf(items.resetItem).returns.toEqualTypeOf<boolean>()
    })
  })

  describe('Boundary values, empty containers, and non-matching transitions', () => {
    it('should safely no-op all methods when container is unavailable or empty', () => {
      const { manager } = createElementManager(undefined)
      const items = new MotionFlipItems(() => manager)

      expect(() => {
        items.init()
        items.initOriginalSize()
        items.update()
        items.reset()
      }).not.toThrow()
      expect(items.resetItem(createTransitionEvent('transform', document.createElement('div')))).toBe(false)

      const emptyContainer = document.createElement('div')
      const emptyManager = createElementManager(emptyContainer).manager
      const emptyItems = new MotionFlipItems(() => emptyManager)

      expect(() => {
        emptyItems.init()
        emptyItems.update()
        emptyItems.reset()
      }).not.toThrow()
    })

    it('should clear stale item references when container unmounts or children change on re-init', () => {
      const container = document.createElement('div')
      const firstChild = document.createElement('div')
      const firstInner = document.createElement('div')
      firstChild.append(firstInner)
      container.append(firstChild)

      vi.spyOn(firstChild, 'getBoundingClientRect').mockReturnValue(createRect(0, 0, 100, 40))

      const { elementRef, manager } = createElementManager(container)
      const items = new MotionFlipItems(() => manager)
      items.init()
      items.update()

      expect(items.resetItem(createTransitionEvent('transform', firstInner))).toBe(true)

      // Unmount container -> init clears tracked items
      elementRef.value = undefined
      items.init()

      expect(items.resetItem(createTransitionEvent('transform', firstInner))).toBe(false)
    })

    it('should return false and leave items intact for non-transform, nested descendant, unrelated, detached, null, and non-DOM targets', () => {
      const container = document.createElement('div')
      const itemElement = document.createElement('div')
      const innerContent = document.createElement('div')
      const nestedGrandchild = document.createElement('span')
      const unrelatedElement = document.createElement('div')
      const detachedElement = document.createElement('div')

      innerContent.append(nestedGrandchild)
      itemElement.append(innerContent)
      container.append(itemElement)

      vi.spyOn(itemElement, 'getBoundingClientRect').mockReturnValue(createRect(10, 10, 80, 40))

      const { manager } = createElementManager(container)
      const items = new MotionFlipItems(() => manager)
      items.init()
      items.update()

      expect(items.resetItem(createTransitionEvent('opacity', innerContent))).toBe(false)
      expect(items.resetItem(createTransitionEvent('width', innerContent))).toBe(false)
      expect(items.resetItem(createTransitionEvent('', innerContent))).toBe(false)
      expect(items.resetItem(createTransitionEvent('transform', nestedGrandchild))).toBe(false)
      expect(items.resetItem(createTransitionEvent('transform', itemElement))).toBe(false)
      expect(items.resetItem(createTransitionEvent('transform', container))).toBe(false)
      expect(items.resetItem(createTransitionEvent('transform', unrelatedElement))).toBe(false)
      expect(items.resetItem(createTransitionEvent('transform', detachedElement))).toBe(false)
      expect(items.resetItem(createTransitionEvent('transform', null))).toBe(false)
      expect(items.resetItem(createTransitionEvent('transform', new EventTarget()))).toBe(false)

      expect(itemElement.classList.contains('d1-motionFlip__item')).toBe(true)
    })
  })

  describe('Instance isolation and SSR safety', () => {
    it('should isolate tracked child items across independent MotionFlipItems instances', () => {
      const containerA = document.createElement('div')
      const childA = document.createElement('div')
      const innerA = document.createElement('div')
      childA.append(innerA)
      containerA.append(childA)

      const containerB = document.createElement('div')
      const childB = document.createElement('div')
      const innerB = document.createElement('div')
      childB.append(innerB)
      containerB.append(childB)

      vi.spyOn(childA, 'getBoundingClientRect').mockReturnValue(createRect(0, 0, 100, 50))
      vi.spyOn(childB, 'getBoundingClientRect').mockReturnValue(createRect(0, 0, 200, 80))

      const managerA = createElementManager(containerA, 'd1.flipA').manager
      const managerB = createElementManager(containerB, 'd2.flipB').manager

      const itemsA = new MotionFlipItems(() => managerA)
      const itemsB = new MotionFlipItems(() => managerB)

      itemsA.init()
      itemsB.init()
      itemsA.update()
      itemsB.update()

      expect(itemsA.resetItem(createTransitionEvent('transform', innerB))).toBe(false)
      expect(childA.classList.contains('d1-flipA__item')).toBe(true)
      expect(childB.classList.contains('d2-flipB__item')).toBe(true)

      expect(itemsA.resetItem(createTransitionEvent('transform', innerA))).toBe(true)
      expect(childA.classList.contains('d1-flipA__item')).toBe(false)
      expect(childB.classList.contains('d2-flipB__item')).toBe(true)
    })

    it('should operate safely in SSR state when element ref is undefined', () => {
      const { manager } = createElementManager(undefined)
      const items = new MotionFlipItems(() => manager)

      expect(() => {
        items.init()
        items.initOriginalSize()
        items.update()
        items.reset()
        items.resetItem(createTransitionEvent('transform', null))
      }).not.toThrow()
    })
  })
})
