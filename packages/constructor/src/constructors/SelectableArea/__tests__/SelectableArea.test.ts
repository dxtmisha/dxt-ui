// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import * as functionalBasic from '@dxtmisha/functional-basic'

import { DraggableWrapperDesign } from '../../DraggableWrapper/DraggableWrapperDesign'
import type {
  DraggableWrapperControl,
  DraggableWrapperEventParameters
} from '../../DraggableWrapper/basicTypes'
import type { DraggableWrapperPropsBasic } from '../../DraggableWrapper/props'
import type {
  DraggableWrapperClasses,
  DraggableWrapperComponents,
  DraggableWrapperExpose
} from '../../DraggableWrapper/types'

import { SelectableArea } from '../SelectableArea'
import { SelectableAreaDesign } from '../SelectableAreaDesign'
import type { SelectableAreaControl, SelectableAreaEventParameters } from '../basicTypes'
import type { SelectableAreaPropsBasic } from '../props'
import type {
  SelectableAreaClasses,
  SelectableAreaComponents,
  SelectableAreaExpose
} from '../types'

/**
 * Creates a DOMRect mock for jsdom layout assertions.
 *
 * Создаёт мок DOMRect для проверок геометрии в jsdom.
 * @param left left coordinate / координата left
 * @param top top coordinate / координата top
 * @param width element width / ширина элемента
 * @param height element height / высота элемента
 * @returns DOMRect object / объект DOMRect
 */
function createRect(left: number, top: number, width = 100, height = 40): DOMRect {
  return {
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
    x: left,
    y: top,
    toJSON: () => ({})
  }
}

/**
 * Inspectable design subclass exposing the orchestrator for lazy-loading checks.
 *
 * Подкласс дизайна с доступом к оркестратору для проверки ленивой инициализации.
 */
class InspectableSelectableAreaDesign extends SelectableAreaDesign<
  SelectableAreaComponents,
  SelectableAreaExpose,
  SelectableAreaClasses,
  SelectableAreaPropsBasic
> {
  /**
   * Returns the internal orchestrator instance.
   *
   * Возвращает внутренний экземпляр оркестратора.
   * @returns orchestrator instance / экземпляр оркестратора
   */
  getOrchestrator(): SelectableArea {
    return this.item
  }
}

describe('SelectableArea (integration)', () => {
  const mountedApps: Array<{ unmount: () => void, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()!
      entry.unmount()
      entry.container.remove()
    }

    document.body.className = ''
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  const mountSelectableArea = (options: {
    props?: SelectableAreaPropsBasic
    attrs?: Record<string, unknown>
    withEmits?: boolean
  } = {}) => {
    const props = reactive<SelectableAreaPropsBasic>({ ...options.props })
    const classes = ref<SelectableAreaClasses>({
      main: { 'd1-selectableArea': true },
      item: 'd1-selectableArea__item',
      square: 'd1-selectableArea__square'
    })
    const emits = options.withEmits === false ? undefined : vi.fn()
    let designInstance: InspectableSelectableAreaDesign | undefined
    let exposed: SelectableAreaExpose | undefined

    const InnerComponent = defineComponent({
      setup(_componentProps, { expose }) {
        const design = new InspectableSelectableAreaDesign(
          'd1.selectableArea',
          props,
          {
            emits,
            classes: classes as never
          }
        )

        designInstance = design
        exposed = design.expose()
        expose(exposed)
        return design.render()
      }
    })

    const RootComponent = defineComponent({
      setup() {
        return () => h(
          InnerComponent,
          {
            'data-testid': 'selectable-root',
            ...options.attrs
          },
          {
            default: (control: SelectableAreaControl) => ['item-1', 'item-2', 'item-3', 'item-4'].map(value =>
              h(
                'div',
                {
                  'class': [control.className, control.classClick],
                  'data-value': value,
                  'data-testid': value,
                  'onClick': control.onClick
                },
                value
              ))
          }
        )
      }
    })

    const container = document.createElement('div')
    document.body.appendChild(container)
    const app = createApp(RootComponent)
    app.mount(container)
    mountedApps.push({ unmount: () => app.unmount(), container })

    const rootElement = container.querySelector<HTMLElement>('[data-testid="selectable-root"]')!
    rootElement.getBoundingClientRect = () => createRect(0, 0, 400, 300)

    const itemElements = ['item-1', 'item-2', 'item-3', 'item-4'].map((id, index) => {
      const element = rootElement.querySelector<HTMLElement>(`[data-testid="${id}"]`)!
      element.getBoundingClientRect = () => createRect(index * 100, 50, 80, 40)
      return element
    })

    const squareElement = rootElement.querySelector<HTMLElement>('.d1-selectableArea__square')!

    return {
      app,
      container,
      props,
      emits,
      design: designInstance!,
      orchestrator: designInstance!.getOrchestrator(),
      exposed: exposed!,
      rootElement,
      itemElements,
      squareElement
    }
  }

  describe('DOM rendering, initial selection, and lazy instantiation', () => {
    it('should render root element, slot items, decorative square, and apply initial selected classes', () => {
      const { orchestrator, rootElement, itemElements, squareElement } = mountSelectableArea({
        props: { selected: ['item-2', 'item-4'] }
      })

      expect(rootElement.tagName).toBe('DIV')
      expect(rootElement.classList.contains('d1-selectableArea')).toBe(true)
      expect(itemElements).toHaveLength(4)
      expect(squareElement).not.toBeNull()
      expect(squareElement.getAttribute('aria-hidden')).toBe('true')

      expect(itemElements[0].classList.contains('d1-selectableArea__item--selected')).toBe(false)
      expect(itemElements[1].classList.contains('d1-selectableArea__item--selected')).toBe(true)
      expect(itemElements[2].classList.contains('d1-selectableArea__item--selected')).toBe(false)
      expect(itemElements[3].classList.contains('d1-selectableArea__item--selected')).toBe(true)

      expect(orchestrator.hasInstance('emit')).toBe(true)
    })

    it('should skip SelectableAreaEmit instantiation when emits callback is not provided', () => {
      const { orchestrator } = mountSelectableArea({ withEmits: false })

      expect(orchestrator.hasInstance('emit')).toBe(false)
      expect(orchestrator.hasInstance('classesData')).toBe(true)
      expect(orchestrator.hasInstance('events')).toBe(true)
      expect(orchestrator.hasInstance('item')).toBe(true)
      expect(orchestrator.hasInstance('square')).toBe(true)
    })
  })

  describe('Click, Meta, Shift, Active, Disabled, and Expose workflows', () => {
    it('should handle click, meta-toggle, shift-range, expose setSelected/reset, and emit selected + v-model', async () => {
      vi.useFakeTimers()
      const { itemElements, emits, exposed } = mountSelectableArea()

      // 1. Single click selects item-1
      itemElements[0].dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await nextTick()
      vi.advanceTimersByTime(16)

      expect(itemElements[0].classList.contains('d1-selectableArea__item--selected')).toBe(true)
      expect(emits).toHaveBeenCalledWith('update:selected', ['item-1'])
      expect(emits).toHaveBeenCalledWith('selected', expect.objectContaining<Partial<SelectableAreaEventParameters>>({
        selected: ['item-1'],
        focus: 'item-1'
      }))

      // 2. Shift-click selects range item-1..item-3
      itemElements[2].dispatchEvent(new MouseEvent('click', { bubbles: true, shiftKey: true }))
      await nextTick()
      vi.advanceTimersByTime(16)

      expect(itemElements[0].classList.contains('d1-selectableArea__item--selected')).toBe(true)
      expect(itemElements[1].classList.contains('d1-selectableArea__item--selected')).toBe(true)
      expect(itemElements[2].classList.contains('d1-selectableArea__item--selected')).toBe(true)
      expect(itemElements[3].classList.contains('d1-selectableArea__item--selected')).toBe(false)

      // 3. Meta-click toggles item-2 off
      itemElements[1].dispatchEvent(new MouseEvent('click', { bubbles: true, metaKey: true }))
      await nextTick()
      vi.advanceTimersByTime(16)

      expect(itemElements[1].classList.contains('d1-selectableArea__item--selected')).toBe(false)
      expect(emits).toHaveBeenLastCalledWith('selected', expect.objectContaining({
        selected: ['item-1', 'item-3'],
        focus: 'item-3'
      }))

      // 4. Expose setSelected and reset
      exposed.setSelected(['item-4'])
      await nextTick()
      expect(itemElements[3].classList.contains('d1-selectableArea__item--selected')).toBe(true)
      expect(itemElements[0].classList.contains('d1-selectableArea__item--selected')).toBe(false)

      exposed.reset()
      await nextTick()
      expect(itemElements.every(element => !element.classList.contains('d1-selectableArea__item--selected'))).toBe(true)
    })

    it('should toggle items continuously in active mode and ignore clicks when disabled', async () => {
      const { props, itemElements } = mountSelectableArea({ props: { active: true } })

      itemElements[0].dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await nextTick()
      itemElements[2].dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await nextTick()

      expect(itemElements[0].classList.contains('d1-selectableArea__item--selected')).toBe(true)
      expect(itemElements[2].classList.contains('d1-selectableArea__item--selected')).toBe(true)

      props.disabled = true
      await nextTick()

      itemElements[1].dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await nextTick()
      expect(itemElements[1].classList.contains('d1-selectableArea__item--selected')).toBe(false)
    })
  })

  describe('Square drag selection & unmount/blur cleanup', () => {
    it('should select intersecting items by dragging square and emit final selection', async () => {
      vi.useFakeTimers()
      const { rootElement, itemElements, squareElement, emits } = mountSelectableArea()

      // Mock square bounding rect matching dragged region covering item-1 (0..80) and item-2 (100..180)
      squareElement.getBoundingClientRect = () => createRect(10, 40, 150, 60)

      rootElement.dispatchEvent(new MouseEvent('mousedown', {
        bubbles: true,
        button: 0,
        clientX: 10,
        clientY: 40
      }))

      expect(squareElement.classList.contains('d1-selectableArea__square--show')).toBe(true)
      expect(document.body.classList.contains('d1-selectableArea__blockSelection')).toBe(true)

      window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1, clientX: 160, clientY: 100 }))
      vi.advanceTimersByTime(16)
      await nextTick()

      expect(itemElements[0].classList.contains('d1-selectableArea__item--selected')).toBe(true)
      expect(itemElements[1].classList.contains('d1-selectableArea__item--selected')).toBe(true)
      expect(itemElements[2].classList.contains('d1-selectableArea__item--selected')).toBe(false)

      window.dispatchEvent(new MouseEvent('mouseup', { buttons: 0, cancelable: true }))
      await nextTick()
      vi.advanceTimersByTime(16)

      expect(squareElement.classList.contains('d1-selectableArea__square--show')).toBe(false)
      expect(document.body.classList.contains('d1-selectableArea__blockSelection')).toBe(false)
      expect(emits).toHaveBeenCalledWith('selected', expect.objectContaining({
        selected: ['item-1', 'item-2'],
        focus: 'item-2'
      }))
    })

    it('should clean up body selection lock, window listeners, and pending emits when unmounted mid-drag', () => {
      vi.useFakeTimers()
      const removeListenerSpy = vi.spyOn(window, 'removeEventListener')
      const { app, container, orchestrator, rootElement, squareElement, emits } = mountSelectableArea()

      rootElement.dispatchEvent(new MouseEvent('mousedown', {
        bubbles: true,
        button: 0,
        clientX: 15,
        clientY: 15
      }))

      expect(document.body.classList.contains('d1-selectableArea__blockSelection')).toBe(true)
      expect(squareElement.classList.contains('d1-selectableArea__square--show')).toBe(true)

      window.dispatchEvent(new MouseEvent('mousemove', { buttons: 1, clientX: 80, clientY: 80 }))

      // Unmount mid-drag before rAF fires
      app.unmount()
      container.remove()
      mountedApps.pop()

      expect(document.body.classList.contains('d1-selectableArea__blockSelection')).toBe(false)
      expect(squareElement.isConnected).toBe(false)
      expect(orchestrator.i('square').getSelectedCurrent()).toEqual([])
      expect(removeListenerSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))
      expect(removeListenerSpy).toHaveBeenCalledWith('blur', expect.any(Function))
      expect(removeListenerSpy).toHaveBeenCalledWith('contextmenu', expect.any(Function))

      vi.advanceTimersByTime(100)
      expect(emits).not.toHaveBeenCalled()
    })

    it('should accurately handle multiple consecutive randomized square drags across all directions and modifier modes', async () => {
      vi.useFakeTimers()
      const { rootElement, itemElements, squareElement } = mountSelectableArea()

      // Bind square bounding rect dynamically to its live inline CSS custom properties
      squareElement.getBoundingClientRect = () => {
        const left = Number.parseFloat(squareElement.style.getPropertyValue('--d1-selectableArea-sys-square-x') || '0')
        const top = Number.parseFloat(squareElement.style.getPropertyValue('--d1-selectableArea-sys-square-y') || '0')
        const width = Number.parseFloat(squareElement.style.getPropertyValue('--d1-selectableArea-sys-square-width') || '0')
        const height = Number.parseFloat(squareElement.style.getPropertyValue('--d1-selectableArea-sys-square-height') || '0')

        return createRect(left, top, width, height)
      }

      // Deterministic pseudo-random generator for reproducible multi-drag coverage
      let seed = 20261209
      const nextRandom = (): number => {
        seed = (seed * 1664525 + 1013904223) % 4294967296
        return seed / 4294967296
      }
      const randomInt = (min: number, max: number): number => Math.floor(nextRandom() * (max - min + 1)) + min

      const endEvents = ['mouseup', 'blur', 'contextmenu'] as const
      let expectedSelected = new Set<string>()

      for (let iteration = 0; iteration < 20; iteration++) {
        const useMetaKey = iteration % 3 === 1
        const startX = randomInt(0, 400)
        const startY = randomInt(0, 300)
        const waypointsCount = randomInt(2, 4)

        rootElement.dispatchEvent(new MouseEvent('mousedown', {
          bubbles: true,
          button: 0,
          clientX: startX,
          clientY: startY,
          metaKey: useMetaKey
        }))

        expect(squareElement.classList.contains('d1-selectableArea__square--show')).toBe(true)
        expect(document.body.classList.contains('d1-selectableArea__blockSelection')).toBe(true)

        let lastX = startX
        let lastY = startY

        for (let stepIndex = 0; stepIndex < waypointsCount; stepIndex++) {
          lastX = randomInt(0, 400)
          lastY = randomInt(0, 300)

          window.dispatchEvent(new MouseEvent('mousemove', {
            buttons: 1,
            clientX: lastX,
            clientY: lastY
          }))

          if (stepIndex % 2 === 0) {
            vi.advanceTimersByTime(16)
          }
        }

        const endEventType = endEvents[iteration % endEvents.length]
        const endEvent = endEventType === 'mouseup'
          ? new MouseEvent('mouseup', { buttons: 0, cancelable: true })
          : new Event(endEventType, { cancelable: endEventType === 'contextmenu' })

        window.dispatchEvent(endEvent)
        await nextTick()
        vi.advanceTimersByTime(16)

        expect(squareElement.classList.contains('d1-selectableArea__square--show')).toBe(false)
        expect(document.body.classList.contains('d1-selectableArea__blockSelection')).toBe(false)

        const dragRectangle = createRect(
          Math.min(startX, lastX),
          Math.min(startY, lastY),
          Math.abs(lastX - startX),
          Math.abs(lastY - startY)
        )

        const nextExpected = new Set<string>(useMetaKey ? expectedSelected : [])

        for (const itemElement of itemElements) {
          const value = itemElement.dataset.value!
          const itemRectangle = itemElement.getBoundingClientRect()
          const intersects = !(
            itemRectangle.right < dragRectangle.left
            || itemRectangle.bottom < dragRectangle.top
            || itemRectangle.left > dragRectangle.right
            || itemRectangle.top > dragRectangle.bottom
          )

          if (intersects) {
            if (nextExpected.has(value)) {
              nextExpected.delete(value)
            } else {
              nextExpected.add(value)
            }
          }
        }

        expectedSelected = nextExpected

        for (const itemElement of itemElements) {
          const value = itemElement.dataset.value!
          expect(itemElement.classList.contains('d1-selectableArea__item--selected')).toBe(expectedSelected.has(value))
        }
      }
    })

    it('should integrate SelectableArea with DraggableWrapper across multiple random lasso-select and multi-item drag cycles', async () => {
      vi.useFakeTimers()

      const itemsList = ref<Array<{ value: string }>>([
        { value: 'card-1' },
        { value: 'card-2' },
        { value: 'card-3' },
        { value: 'card-4' },
        { value: 'card-5' },
        { value: 'card-6' }
      ])
      const selectedValues = ref<string[]>([])
      const selectableProps = reactive<SelectableAreaPropsBasic>({ selected: selectedValues.value })
      const draggableProps = reactive<DraggableWrapperPropsBasic>({ delay: 0 })

      const selectableClasses = ref<SelectableAreaClasses>({
        main: { 'd1-selectableArea': true },
        item: 'd1-selectableArea__item',
        square: 'd1-selectableArea__square'
      })
      const draggableClasses = ref<DraggableWrapperClasses>({
        main: { 'd1-draggableWrapper': true },
        item: 'd1-draggableWrapper__item',
        square: 'd1-draggableWrapper__square'
      })

      let draggableExpose: DraggableWrapperExpose | undefined
      const positionPayloads: DraggableWrapperEventParameters[] = []

      const selectableEmits = (event: string, value: unknown): void => {
        if (event === 'update:selected' && Array.isArray(value)) {
          selectedValues.value = [...(value as string[])]
          selectableProps.selected = selectedValues.value
        }
      }

      const draggableEmits = (event: string, parameters: DraggableWrapperEventParameters): void => {
        if (event === 'position' && draggableExpose) {
          positionPayloads.push(parameters)
          itemsList.value = draggableExpose.toNewPosition(itemsList.value, parameters)
        }
      }

      const SelectableInner = defineComponent({
        setup() {
          const design = new InspectableSelectableAreaDesign(
            'd1.selectableArea',
            selectableProps,
            {
              emits: selectableEmits as never,
              classes: selectableClasses as never
            }
          )
          return design.render()
        }
      })

      const DraggableInner = defineComponent({
        setup(_componentProps, { expose }) {
          const design = new DraggableWrapperDesign<
            DraggableWrapperComponents,
            DraggableWrapperExpose,
            DraggableWrapperClasses,
            DraggableWrapperPropsBasic
          >(
            'd1.draggableWrapper',
            draggableProps,
            {
              emits: draggableEmits as never,
              classes: draggableClasses as never
            }
          )
          draggableExpose = design.expose()
          expose(draggableExpose)
          return design.render()
        }
      })

      const CombinedRoot = defineComponent({
        setup() {
          return () => h(
            SelectableInner,
            { 'data-testid': 'combined-selectable' },
            {
              default: (selectableControl: SelectableAreaControl) => [
                h(
                  DraggableInner,
                  { 'data-testid': 'combined-draggable' },
                  {
                    default: (draggableControl: DraggableWrapperControl) => itemsList.value.map(entry => h(
                      'div',
                      {
                        'key': entry.value,
                        'class': [
                          selectableControl.className,
                          selectableControl.classClick,
                          selectedValues.value.includes(entry.value) ? selectableControl.classSelection : undefined,
                          draggableControl.className,
                          draggableControl.classClick,
                          draggableControl.classPosition,
                          selectedValues.value.includes(entry.value) ? draggableControl.classSelected : undefined
                        ],
                        'data-value': entry.value,
                        'onClick': selectableControl.onClick
                      },
                      entry.value
                    ))
                  }
                )
              ]
            }
          )
        }
      })

      const container = document.createElement('div')
      document.body.appendChild(container)
      const app = createApp(CombinedRoot)
      app.mount(container)
      mountedApps.push({ unmount: () => app.unmount(), container })

      const selectableRoot = container.querySelector<HTMLElement>('[data-testid="combined-selectable"]')!
      const draggableRoot = container.querySelector<HTMLElement>('[data-testid="combined-draggable"]')!
      const lassoSquare = selectableRoot.querySelector<HTMLElement>('.d1-selectableArea__square')!
      const draggableSquare = draggableRoot.querySelector<HTMLElement>('.d1-draggableWrapper__square')!

      selectableRoot.getBoundingClientRect = () => createRect(0, 0, 700, 120)
      draggableRoot.getBoundingClientRect = () => createRect(0, 0, 700, 120)

      lassoSquare.getBoundingClientRect = () => {
        const left = Number.parseFloat(lassoSquare.style.getPropertyValue('--d1-selectableArea-sys-square-x') || '0')
        const top = Number.parseFloat(lassoSquare.style.getPropertyValue('--d1-selectableArea-sys-square-y') || '0')
        const width = Number.parseFloat(lassoSquare.style.getPropertyValue('--d1-selectableArea-sys-square-width') || '0')
        const height = Number.parseFloat(lassoSquare.style.getPropertyValue('--d1-selectableArea-sys-square-height') || '0')

        return createRect(left, top, width, height)
      }

      const syncItemRectangles = (): HTMLElement[] => {
        const elements = Array.from(draggableRoot.querySelectorAll<HTMLElement>('[data-value]'))
        elements.forEach((element, index) => {
          element.getBoundingClientRect = () => createRect(index * 100 + 10, 20, 80, 60)
        })
        return elements
      }

      let seed = 20261210
      const nextRandom = (): number => {
        seed = (seed * 1664525 + 1013904223) % 4294967296
        return seed / 4294967296
      }
      const randomInt = (min: number, max: number): number => Math.floor(nextRandom() * (max - min + 1)) + min

      let activeTargetElement: HTMLElement | undefined
      vi.spyOn(functionalBasic, 'domElementsFromPoint').mockImplementation(() => (
        activeTargetElement ? [activeTargetElement, draggableRoot] : [draggableRoot]
      ))

      for (let cycle = 0; cycle < 10; cycle++) {
        const currentElements = syncItemRectangles()
        const startIndex = randomInt(0, 3)
        const span = randomInt(1, Math.min(2, 5 - startIndex))
        const endIndex = startIndex + span

        // 1. Random lasso selection starting from empty wrapper space (left-to-right or right-to-left)
        const dragRightToLeft = cycle % 2 === 0
        const lassoStartX = dragRightToLeft ? endIndex * 100 + 95 : startIndex * 100 + 5
        const lassoEndX = dragRightToLeft ? startIndex * 100 + 20 : endIndex * 100 + 70
        const lassoStartY = randomInt(5, 30)
        const lassoEndY = randomInt(55, 100)

        selectableRoot.dispatchEvent(new MouseEvent('mousedown', {
          bubbles: true,
          button: 0,
          clientX: lassoStartX,
          clientY: lassoStartY
        }))

        expect(lassoSquare.classList.contains('d1-selectableArea__square--show')).toBe(true)
        expect(draggableSquare.classList.contains('d1-draggableWrapper__square--show')).toBe(false)

        window.dispatchEvent(new MouseEvent('mousemove', {
          buttons: 1,
          clientX: lassoEndX,
          clientY: lassoEndY
        }))
        vi.advanceTimersByTime(16)
        window.dispatchEvent(new MouseEvent('mouseup', { buttons: 0, cancelable: true }))
        await nextTick()
        vi.advanceTimersByTime(16)

        expect(lassoSquare.classList.contains('d1-selectableArea__square--show')).toBe(false)
        expect(document.body.classList.contains('d1-selectableArea__blockSelection')).toBe(false)

        const expectedLassoGroup = currentElements
          .slice(startIndex, endIndex + 1)
          .map(element => element.dataset.value!)

        expect(selectedValues.value).toEqual(expectedLassoGroup)

        // Verify DraggableWrapper received synced classSelected on every selected item
        const syncedElements = syncItemRectangles()
        const unselectedElements = syncedElements.filter(element => !expectedLassoGroup.includes(element.dataset.value!))
        const selectedElements = syncedElements.filter(element => expectedLassoGroup.includes(element.dataset.value!))

        for (const element of selectedElements) {
          expect(element.classList.contains('d1-draggableWrapper__item--selected')).toBe(true)
        }

        // 2. Drag one random selected card onto a random unselected target card via DraggableWrapper
        const draggedElement = selectedElements[randomInt(0, selectedElements.length - 1)]!
        const targetElement = unselectedElements[randomInt(0, unselectedElements.length - 1)]!
        const draggedRect = draggedElement.getBoundingClientRect()
        const targetRect = targetElement.getBoundingClientRect()
        const dropBefore = cycle % 3 !== 0

        activeTargetElement = targetElement

        draggedElement.dispatchEvent(new MouseEvent('mousedown', {
          bubbles: true,
          cancelable: true,
          button: 0,
          clientX: draggedRect.left + 20,
          clientY: draggedRect.top + 20
        }))
        vi.advanceTimersByTime(0)

        expect(draggedElement.classList.contains('d1-draggableWrapper__item--active')).toBe(true)
        expect(draggableSquare.classList.contains('d1-draggableWrapper__square--show')).toBe(true)
        expect(lassoSquare.classList.contains('d1-selectableArea__square--show')).toBe(false)

        window.dispatchEvent(new MouseEvent('mousemove', {
          buttons: 1,
          clientX: dropBefore ? targetRect.left + 10 : targetRect.right - 10,
          clientY: targetRect.top + 30
        }))
        vi.advanceTimersByTime(16)

        window.dispatchEvent(new MouseEvent('mouseup', { buttons: 0 }))
        draggedElement.dispatchEvent(new TransitionEvent('transitionend', {
          bubbles: true,
          propertyName: 'transform'
        }))
        vi.advanceTimersByTime(240)
        await nextTick()

        expect(draggedElement.classList.contains('d1-draggableWrapper__item--active')).toBe(false)
        expect(draggableSquare.classList.contains('d1-draggableWrapper__square--show')).toBe(false)
        expect(document.body.classList.contains('d1-draggableWrapper__blockSelection')).toBe(false)
        expect(itemsList.value).toHaveLength(6)
        expect(new Set(itemsList.value.map(entry => entry.value)).size).toBe(6)

        const lastPayload = positionPayloads[positionPayloads.length - 1]!
        expect(lastPayload.valueSelection).toEqual(expectedLassoGroup)
        expect(lastPayload.valueTo).toBe(targetElement.dataset.value)
      }

      expect(positionPayloads).toHaveLength(10)
    })

    it('should handle repeated drag -> click/Shift+Click/Meta+Click/lasso reselection -> drag cycles with jitter and interrupted return transitions', async () => {
      vi.useFakeTimers()

      const itemsList = ref<Array<{ value: string }>>([
        { value: 'card-1' },
        { value: 'card-2' },
        { value: 'card-3' },
        { value: 'card-4' },
        { value: 'card-5' },
        { value: 'card-6' }
      ])
      const selectedValues = ref<string[]>(['card-1', 'card-2'])
      const selectableProps = reactive<SelectableAreaPropsBasic>({ selected: selectedValues.value })
      const draggableProps = reactive<DraggableWrapperPropsBasic>({ delay: 0 })

      const selectableClasses = ref<SelectableAreaClasses>({
        main: { 'd1-selectableArea': true },
        item: 'd1-selectableArea__item',
        square: 'd1-selectableArea__square'
      })
      const draggableClasses = ref<DraggableWrapperClasses>({
        main: { 'd1-draggableWrapper': true },
        item: 'd1-draggableWrapper__item',
        square: 'd1-draggableWrapper__square'
      })

      let draggableExpose: DraggableWrapperExpose | undefined
      const positionPayloads: DraggableWrapperEventParameters[] = []

      const selectableEmits = (event: string, value: unknown): void => {
        if (event === 'update:selected' && Array.isArray(value)) {
          selectedValues.value = [...(value as string[])]
          selectableProps.selected = selectedValues.value
        }
      }

      const draggableEmits = (event: string, parameters: DraggableWrapperEventParameters): void => {
        if (event === 'position' && draggableExpose) {
          positionPayloads.push(parameters)
          itemsList.value = draggableExpose.toNewPosition(itemsList.value, parameters)
        }
      }

      const SelectableInner = defineComponent({
        setup() {
          const design = new InspectableSelectableAreaDesign(
            'd1.selectableArea',
            selectableProps,
            {
              emits: selectableEmits as never,
              classes: selectableClasses as never
            }
          )
          return design.render()
        }
      })

      const DraggableInner = defineComponent({
        setup(_componentProps, { expose }) {
          const design = new DraggableWrapperDesign<
            DraggableWrapperComponents,
            DraggableWrapperExpose,
            DraggableWrapperClasses,
            DraggableWrapperPropsBasic
          >(
            'd1.draggableWrapper',
            draggableProps,
            {
              emits: draggableEmits as never,
              classes: draggableClasses as never
            }
          )
          draggableExpose = design.expose()
          expose(draggableExpose)
          return design.render()
        }
      })

      const CombinedRoot = defineComponent({
        setup() {
          return () => h(
            SelectableInner,
            { 'data-testid': 'reselect-selectable' },
            {
              default: (selectableControl: SelectableAreaControl) => [
                h(
                  DraggableInner,
                  { 'data-testid': 'reselect-draggable' },
                  {
                    default: (draggableControl: DraggableWrapperControl) => itemsList.value.map(entry => h(
                      'div',
                      {
                        'key': entry.value,
                        'class': [
                          selectableControl.className,
                          selectableControl.classClick,
                          selectedValues.value.includes(entry.value) ? selectableControl.classSelection : undefined,
                          draggableControl.className,
                          draggableControl.classClick,
                          draggableControl.classPosition,
                          selectedValues.value.includes(entry.value) ? draggableControl.classSelected : undefined
                        ],
                        'data-value': entry.value,
                        'onClick': selectableControl.onClick
                      },
                      entry.value
                    ))
                  }
                )
              ]
            }
          )
        }
      })

      const container = document.createElement('div')
      document.body.appendChild(container)
      const app = createApp(CombinedRoot)
      app.mount(container)
      mountedApps.push({ unmount: () => app.unmount(), container })

      const selectableRoot = container.querySelector<HTMLElement>('[data-testid="reselect-selectable"]')!
      const draggableRoot = container.querySelector<HTMLElement>('[data-testid="reselect-draggable"]')!
      const draggableSquare = draggableRoot.querySelector<HTMLElement>('.d1-draggableWrapper__square')!

      selectableRoot.getBoundingClientRect = () => createRect(0, 0, 700, 120)
      draggableRoot.getBoundingClientRect = () => createRect(0, 0, 700, 120)

      const syncItemRectangles = (): HTMLElement[] => {
        const elements = Array.from(draggableRoot.querySelectorAll<HTMLElement>('[data-value]'))
        elements.forEach((element, index) => {
          element.getBoundingClientRect = () => createRect(index * 100 + 10, 20, 80, 60)
        })
        return elements
      }

      let activeTargetElement: HTMLElement | undefined
      vi.spyOn(functionalBasic, 'domElementsFromPoint').mockImplementation(() => (
        activeTargetElement ? [activeTargetElement, draggableRoot] : [draggableRoot]
      ))

      const simulateHumanClick = async (
        element: HTMLElement,
        options: { shiftKey?: boolean, metaKey?: boolean, jitter?: number } = {}
      ): Promise<void> => {
        const rect = element.getBoundingClientRect()
        const jitter = options.jitter ?? 2

        activeTargetElement = element

        element.dispatchEvent(new MouseEvent('mousedown', {
          bubbles: true,
          cancelable: true,
          button: 0,
          clientX: rect.left + 20,
          clientY: rect.top + 20,
          shiftKey: options.shiftKey,
          metaKey: options.metaKey
        }))
        vi.advanceTimersByTime(0)

        // Sub-threshold hand jitter (2px < 4px) must not suppress the click
        window.dispatchEvent(new MouseEvent('mousemove', {
          buttons: 1,
          clientX: rect.left + 20 + jitter,
          clientY: rect.top + 20 + jitter
        }))
        window.dispatchEvent(new MouseEvent('mouseup', { buttons: 0 }))

        // Browser click triggers Vue :class patch while item is in --return (no transitionend!)
        element.dispatchEvent(new MouseEvent('click', {
          bubbles: true,
          cancelable: true,
          shiftKey: options.shiftKey,
          metaKey: options.metaKey
        }))
        await nextTick()
        vi.advanceTimersByTime(400)
        await nextTick()
      }

      const simulateDrag = async (
        sourceElement: HTMLElement,
        targetElement: HTMLElement,
        finishMode: 'transition' | 'fast-interrupt' = 'transition'
      ): Promise<void> => {
        const sourceRect = sourceElement.getBoundingClientRect()
        const targetRect = targetElement.getBoundingClientRect()

        activeTargetElement = targetElement

        sourceElement.dispatchEvent(new MouseEvent('mousedown', {
          bubbles: true,
          cancelable: true,
          button: 0,
          clientX: sourceRect.left + 20,
          clientY: sourceRect.top + 20
        }))
        vi.advanceTimersByTime(0)

        window.dispatchEvent(new MouseEvent('mousemove', {
          buttons: 1,
          clientX: targetRect.left + 10,
          clientY: targetRect.top + 25
        }))
        vi.advanceTimersByTime(16)
        window.dispatchEvent(new MouseEvent('mouseup', { buttons: 0 }))

        // Trailing synthetic click right after drag must be suppressed (preserving multi-selection)
        sourceElement.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }))

        if (finishMode === 'transition') {
          sourceElement.dispatchEvent(new TransitionEvent('transitionend', {
            bubbles: true,
            propertyName: 'transform'
          }))
          vi.advanceTimersByTime(260)
          await nextTick()
        }
      }

      // Cycle 1: Drag initial group [card-1, card-2] onto card-4
      let elements = syncItemRectangles()
      await simulateDrag(elements[0]!, elements[3]!)
      expect(selectedValues.value).toEqual(['card-1', 'card-2'])
      expect(draggableSquare.classList.contains('d1-draggableWrapper__square--show')).toBe(false)
      expect(document.body.classList.contains('d1-draggableWrapper__blockSelection')).toBe(false)

      // Cycle 2: Human click with 2px jitter on card-5 -> changes selection without stuck square or body lock
      elements = syncItemRectangles()
      const card5 = elements.find(element => element.dataset.value === 'card-5')!
      await simulateHumanClick(card5, { jitter: 2 })
      expect(selectedValues.value).toEqual(['card-5'])
      expect(draggableSquare.classList.contains('d1-draggableWrapper__square--show')).toBe(false)
      expect(document.body.classList.contains('d1-draggableWrapper__blockSelection')).toBe(false)

      // Cycle 3: Meta+Click card-3 -> expands multi-selection, then drag [card-5, card-3] onto card-6
      elements = syncItemRectangles()
      const card3 = elements.find(element => element.dataset.value === 'card-3')!
      await simulateHumanClick(card3, { metaKey: true, jitter: 2 })
      expect(selectedValues.value).toEqual(['card-5', 'card-3'])
      expect(draggableSquare.classList.contains('d1-draggableWrapper__square--show')).toBe(false)

      elements = syncItemRectangles()
      const card5After = elements.find(element => element.dataset.value === 'card-5')!
      const card6 = elements.find(element => element.dataset.value === 'card-6')!
      await simulateDrag(card5After, card6, 'fast-interrupt')

      // Cycle 4: Immediately click card-1 before previous transitionend/emit finishes -> previous drop flushes cleanly
      const card1 = syncItemRectangles().find(element => element.dataset.value === 'card-1')!
      await simulateHumanClick(card1, { jitter: 1 })
      expect(selectedValues.value).toEqual(['card-1'])
      expect(positionPayloads).toHaveLength(2)
      expect(itemsList.value).toHaveLength(6)
      expect(new Set(itemsList.value.map(entry => entry.value)).size).toBe(6)
      expect(draggableSquare.classList.contains('d1-draggableWrapper__square--show')).toBe(false)
      expect(document.body.classList.contains('d1-draggableWrapper__blockSelection')).toBe(false)

      // Cycle 5: Shift+Click to select range after reorders, then drag range onto remaining unselected card
      elements = syncItemRectangles()
      const card1Index = elements.findIndex(element => element.dataset.value === 'card-1')
      const rangeEndIndex = card1Index <= 3 ? card1Index + 2 : card1Index - 2
      await simulateHumanClick(elements[rangeEndIndex]!, { shiftKey: true, jitter: 2 })
      expect(selectedValues.value.length).toBeGreaterThanOrEqual(2)

      elements = syncItemRectangles()
      const draggedRangeItem = elements.find(element => selectedValues.value.includes(element.dataset.value!))!
      const unselectedTarget = elements.find(element => !selectedValues.value.includes(element.dataset.value!))!
      const expectedGroupBeforeDrag = [...selectedValues.value].sort()
      await simulateDrag(draggedRangeItem, unselectedTarget)

      expect([...selectedValues.value].sort()).toEqual(expectedGroupBeforeDrag)
      expect(positionPayloads).toHaveLength(3)
      expect(itemsList.value).toHaveLength(6)
      expect(new Set(itemsList.value.map(entry => entry.value)).size).toBe(6)
      expect(draggableSquare.classList.contains('d1-draggableWrapper__square--show')).toBe(false)
      expect(document.body.classList.contains('d1-draggableWrapper__blockSelection')).toBe(false)
    })
  })
})
