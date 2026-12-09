// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'

import { MotionFlip } from '../MotionFlip'
import { MotionFlipDesign } from '../MotionFlipDesign'
import type { MotionFlipPropsBasic } from '../props'
import type {
  MotionFlipClasses,
  MotionFlipComponents,
  MotionFlipExpose
} from '../types'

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

describe('MotionFlip (Full Component Integration)', () => {
  let rafCallbacks: Map<number, FrameRequestCallback>
  let nextFrameId: number
  let observeSpy: ReturnType<typeof vi.fn>
  let disconnectSpy: ReturnType<typeof vi.fn>
  let mutationCallback: MutationCallback | undefined
  let resizeObserveSpy: ReturnType<typeof vi.fn>
  let resizeDisconnectSpy: ReturnType<typeof vi.fn>
  let resizeCallback: ResizeObserverCallback | undefined
  const containers: HTMLElement[] = []

  const flushNextFrame = () => {
    const entries = Array.from(rafCallbacks.entries())
    rafCallbacks.clear()
    for (const [, callback] of entries) {
      callback(performance.now())
    }
  }

  beforeEach(() => {
    vi.useFakeTimers()
    rafCallbacks = new Map()
    nextFrameId = 1
    observeSpy = vi.fn()
    disconnectSpy = vi.fn()
    mutationCallback = undefined
    resizeObserveSpy = vi.fn()
    resizeDisconnectSpy = vi.fn()
    resizeCallback = undefined

    vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => {
      const id = nextFrameId++
      rafCallbacks.set(id, callback)
      return id
    }))

    vi.stubGlobal('cancelAnimationFrame', vi.fn((id: number) => {
      rafCallbacks.delete(id)
    }))

    class MockMutationObserver {
      constructor(callback: MutationCallback) {
        mutationCallback = callback
      }

      observe = observeSpy
      disconnect = disconnectSpy
      takeRecords = vi.fn(() => [])
    }

    class MockResizeObserver {
      constructor(callback: ResizeObserverCallback) {
        resizeCallback = callback
      }

      observe = resizeObserveSpy
      disconnect = resizeDisconnectSpy
      unobserve = vi.fn()
    }

    vi.stubGlobal('MutationObserver', MockMutationObserver)
    vi.stubGlobal('ResizeObserver', MockResizeObserver)
  })

  afterEach(() => {
    while (containers.length > 0) {
      containers.pop()?.remove()
    }
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  const mountFlipHost = (initialProps: MotionFlipPropsBasic = {}) => {
    let createdLogic: MotionFlip | undefined
    const registerLogic = (instance: MotionFlip) => {
      createdLogic = instance
    }

    class TrackedMotionFlip extends MotionFlip {
      constructor(...args: ConstructorParameters<typeof MotionFlip>) {
        super(...args)
        registerLogic(this)
      }
    }

    const FlipComponent = defineComponent({
      name: 'D1MotionFlip',
      props: {
        auto: {
          type: Boolean,
          default: initialProps.auto ?? true
        },
        disabled: {
          type: Boolean,
          default: initialProps.disabled ?? false
        }
      },
      setup(props, context) {
        const design = new MotionFlipDesign<
          MotionFlipComponents,
          MotionFlipExpose,
          MotionFlipClasses,
          MotionFlipPropsBasic
        >(
          'd1.motion-flip',
          props,
          undefined,
          TrackedMotionFlip
        )

        context.expose(design.expose())
        return design.render()
      }
    })

    const flipRef = ref<MotionFlipExpose | undefined>(undefined)
    const auto = ref(initialProps.auto ?? true)
    const disabled = ref(initialProps.disabled ?? false)
    const items = ref(['A', 'B'])

    const container = document.createElement('div')
    document.body.appendChild(container)
    containers.push(container)

    const app = createApp({
      render: () => h(
        FlipComponent,
        {
          ref: flipRef,
          auto: auto.value,
          disabled: disabled.value
        },
        {
          default: () => items.value.map(label => (
            h('div', { key: label, class: 'flip-item' }, [
              h('span', { class: 'flip-inner' }, label)
            ])
          ))
        }
      )
    })

    app.mount(container)

    return {
      rootElement: container.firstElementChild as HTMLElement,
      auto,
      disabled,
      items,
      unmount: () => app.unmount(),
      getLogic: () => createdLogic!,
      getExpose: () => flipRef.value!
    }
  }

  it('should execute full manual FLIP animation cycle and clean up on transitionend', async () => {
    const { rootElement, items, unmount, getExpose } = mountFlipHost({ auto: false })
    const itemElements = Array.from(rootElement.querySelectorAll('.flip-item')) as HTMLElement[]

    vi.spyOn(itemElements[0]!, 'getBoundingClientRect')
      .mockReturnValueOnce(createRect(0, 0, 100, 40))
      .mockReturnValueOnce(createRect(60, 0, 100, 40))
    vi.spyOn(itemElements[1]!, 'getBoundingClientRect')
      .mockReturnValueOnce(createRect(60, 0, 100, 40))
      .mockReturnValueOnce(createRect(0, 0, 100, 40))

    await getExpose().update(async () => {
      items.value = ['B', 'A']
      await nextTick()
    })

    // Frame 1: freeze + CSS vars
    flushNextFrame()
    expect(rootElement.classList.contains('d1-motionFlip--freeze')).toBe(true)
    expect(itemElements[0]!.classList.contains('d1-motionFlip__item')).toBe(true)
    expect(itemElements[0]!.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('-60px')

    // Frame 2: go class
    flushNextFrame()
    expect(rootElement.classList.contains('d1-motionFlip--go')).toBe(true)

    // Dispatch transform transitionend on inner span (child of __item)
    const innerSpan = itemElements[0]!.querySelector('.flip-inner')!
    const transitionEvent = new Event('transitionend', { bubbles: true })
    Object.defineProperty(transitionEvent, 'propertyName', { value: 'transform' })
    innerSpan.dispatchEvent(transitionEvent)

    expect(itemElements[0]!.classList.contains('d1-motionFlip__item')).toBe(false)

    // Next RAF completes reset
    flushNextFrame()
    expect(rootElement.classList.contains('d1-motionFlip--freeze')).toBe(false)
    expect(rootElement.classList.contains('d1-motionFlip--go')).toBe(false)

    unmount()
  })

  it('should reset FLIP animation via 1024ms fallback timeout when transitionend does not fire', async () => {
    const { rootElement, items, unmount, getExpose } = mountFlipHost({ auto: false })
    const itemElements = Array.from(rootElement.querySelectorAll('.flip-item')) as HTMLElement[]

    vi.spyOn(itemElements[0]!, 'getBoundingClientRect')
      .mockReturnValueOnce(createRect(0, 0, 100, 40))
      .mockReturnValueOnce(createRect(40, 0, 100, 40))
    vi.spyOn(itemElements[1]!, 'getBoundingClientRect')
      .mockReturnValueOnce(createRect(40, 0, 100, 40))
      .mockReturnValueOnce(createRect(0, 0, 100, 40))

    await getExpose().update(async () => {
      items.value = ['B', 'A']
      await nextTick()
    })

    flushNextFrame()
    flushNextFrame()
    expect(rootElement.classList.contains('d1-motionFlip--go')).toBe(true)

    vi.advanceTimersByTime(1024)
    flushNextFrame()

    expect(rootElement.classList.contains('d1-motionFlip--freeze')).toBe(false)
    expect(rootElement.classList.contains('d1-motionFlip--go')).toBe(false)
    expect(itemElements[0]!.classList.contains('d1-motionFlip__item')).toBe(false)

    unmount()
  })

  it('should keep observer lazy when auto is false and activate it reactively when toggled to true', async () => {
    const { rootElement, auto, unmount, getLogic } = mountFlipHost({ auto: false })
    const logic = getLogic()

    expect(logic.hasInstance('observer')).toBe(false)
    expect(logic.hasInstance('action')).toBe(false)
    expect(observeSpy).not.toHaveBeenCalled()

    auto.value = true
    await nextTick()

    expect(logic.hasInstance('observer')).toBe(true)
    expect(observeSpy).toHaveBeenCalledWith(rootElement, { childList: true })

    // Trigger DOM mutation callback
    mutationCallback?.([], {} as MutationObserver)
    expect(logic.hasInstance('action')).toBe(true)
    expect(rafCallbacks.size).toBe(1)

    // Unmount cleans up observer and active RAF
    unmount()
    expect(disconnectSpy).toHaveBeenCalled()
    expect(rafCallbacks.size).toBe(0)
  })

  it('should abort animation immediately via exposed stop() and respect disabled prop', async () => {
    const { rootElement, disabled, unmount, getExpose, getLogic } = mountFlipHost({ auto: false, disabled: true })
    const logic = getLogic()

    const callback = vi.fn()
    await getExpose().update(callback)
    expect(callback).toHaveBeenCalledTimes(1)
    expect(logic.hasInstance('action')).toBe(false)

    disabled.value = false
    await nextTick()

    await getExpose().update(callback)
    expect(callback).toHaveBeenCalledTimes(2)
    expect(logic.hasInstance('action')).toBe(true)
    expect(rafCallbacks.size).toBe(1)

    getExpose().stop()
    expect(rafCallbacks.size).toBe(0)
    expect(rootElement.classList.contains('d1-motionFlip--freeze')).toBe(false)

    unmount()
  })

  it('should keep auto-mode FLIP deltas accurate after page scroll without adding scroll offset', async () => {
    let pageScrollY = 0
    const containerSpy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      if (this.classList.contains('flip-item')) {
        const index = Array.from(this.parentElement?.children ?? []).indexOf(this)
        return createRect(1200 - pageScrollY + index * 60, 0, 100, 40)
      }
      if (this.querySelector('.flip-item')) {
        return createRect(1200 - pageScrollY, 0, 300, 120)
      }
      return createRect(0, 0, 0, 0)
    })

    const scrolledHost = mountFlipHost({ auto: true })
    const scrolledItems = Array.from(scrolledHost.rootElement.querySelectorAll('.flip-item')) as HTMLElement[]

    // User scrolls page down 1000px after initial mount
    pageScrollY = 1000

    scrolledHost.items.value = ['B', 'A']
    await nextTick()
    mutationCallback?.([], {} as MutationObserver)

    flushNextFrame()
    expect(scrolledItems[0]!.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('-60px')
    expect(scrolledItems[1]!.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('60px')

    containerSpy.mockRestore()
    scrolledHost.unmount()
  })

  it('should refresh auto-mode baseline geometry on container and window resize without eagerly instantiating action', async () => {
    let isCompactLayout = false
    const rectSpy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      if (this.classList.contains('flip-item')) {
        const index = Array.from(this.parentElement?.children ?? []).indexOf(this)
        return isCompactLayout
          ? createRect(index * 60, 0, 100, 40)
          : createRect(0, index * 120, 100, 40)
      }
      if (this.querySelector('.flip-item')) {
        return isCompactLayout
          ? createRect(0, 0, 120, 120)
          : createRect(0, 0, 300, 40)
      }
      return createRect(0, 0, 0, 0)
    })

    const resizedHost = mountFlipHost({ auto: true })
    const logic = resizedHost.getLogic()
    const itemElements = Array.from(resizedHost.rootElement.querySelectorAll('.flip-item')) as HTMLElement[]

    expect(resizeObserveSpy).toHaveBeenCalledWith(resizedHost.rootElement)
    expect(logic.hasInstance('action')).toBe(false)

    // Viewport/container shrinks so items reflow from horizontal row to vertical stack
    isCompactLayout = true
    resizeCallback?.([], {} as ResizeObserver)
    window.dispatchEvent(new Event('resize'))
    flushNextFrame()

    // Resize must keep action strictly lazy
    expect(logic.hasInstance('action')).toBe(false)

    // Reorder items after resize: deltas should reflect only the new vertical layout, not stale horizontal left=120px
    resizedHost.items.value = ['B', 'A']
    await nextTick()
    mutationCallback?.([], {} as MutationObserver)

    // Container resize firing during active FLIP animation must not overwrite pre-mutation original geometry
    resizeCallback?.([], {} as ResizeObserver)

    flushNextFrame()
    expect(itemElements[0]!.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('-60px')
    expect(itemElements[0]!.style.getPropertyValue('--d1-motionFlip-sys-left')).toBe('0px')
    expect(itemElements[1]!.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('60px')
    expect(itemElements[1]!.style.getPropertyValue('--d1-motionFlip-sys-left')).toBe('0px')

    rectSpy.mockRestore()
    resizedHost.unmount()
    expect(resizeDisconnectSpy).toHaveBeenCalled()
  })

  it('should leave stationary items untouched, animate entering items via enter class and opacity transitionend, and avoid double go during manual update in auto mode', async () => {
    const host = mountFlipHost({ auto: true })
    host.items.value = ['A', 'B', 'C']
    await nextTick()

    const getCardElements = () => Array.from(host.rootElement.querySelectorAll('.flip-item')) as HTMLElement[]
    const positions = new Map<string, DOMRect>([
      ['A', createRect(0, 0, 100, 40)],
      ['B', createRect(60, 0, 100, 40)],
      ['C', createRect(120, 0, 100, 40)],
      ['D', createRect(180, 0, 100, 40)]
    ])

    const rectSpy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      if (this.classList.contains('flip-item')) {
        const label = this.textContent?.trim() ?? ''
        return positions.get(label) ?? createRect(0, 0, 100, 40)
      }
      if (this.querySelector('.flip-item')) {
        return createRect(0, 0, 300, 240)
      }
      return createRect(0, 0, 0, 0)
    })

    // 1. Manual update() in auto:true mode with a mutation firing during callback must not double-trigger go()
    const goSpy = vi.spyOn(host.getLogic().i('action'), 'go')
    await host.getExpose().update(async () => {
      positions.set('A', createRect(60, 0, 100, 40))
      positions.set('B', createRect(0, 0, 100, 40))
      host.items.value = ['B', 'A', 'C']
      await nextTick()
      mutationCallback?.([], {} as MutationObserver)
    })

    expect(goSpy).toHaveBeenCalledTimes(1)

    // Frame 1: A and B moved -> get __item; stationary C stays completely untouched
    flushNextFrame()
    const [cardB, cardA, cardC] = getCardElements()
    expect(cardA!.classList.contains('d1-motionFlip__item')).toBe(true)
    expect(cardB!.classList.contains('d1-motionFlip__item')).toBe(true)
    expect(cardC!.classList.contains('d1-motionFlip__item')).toBe(false)
    expect(cardC!.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('')

    // Complete first animation via transform transitionend
    flushNextFrame()
    const innerA = cardA!.querySelector('.flip-inner')!
    const transformEnd = new Event('transitionend', { bubbles: true })
    Object.defineProperty(transformEnd, 'propertyName', { value: 'transform' })
    innerA.dispatchEvent(transformEnd)
    flushNextFrame()

    // 2. Append new card D: existing A/B/C stay stationary, only D gets --enter and settles on opacity transitionend
    host.items.value = ['B', 'A', 'C', 'D']
    await nextTick()
    mutationCallback?.([], {} as MutationObserver)

    flushNextFrame()
    const cardsWithD = getCardElements()
    const cardD = cardsWithD[3]!
    expect(cardsWithD[0]!.classList.contains('d1-motionFlip__item')).toBe(false)
    expect(cardsWithD[1]!.classList.contains('d1-motionFlip__item')).toBe(false)
    expect(cardsWithD[2]!.classList.contains('d1-motionFlip__item')).toBe(false)
    expect(cardD.classList.contains('d1-motionFlip--enter')).toBe(true)

    flushNextFrame()
    expect(host.rootElement.classList.contains('d1-motionFlip--go')).toBe(true)

    const opacityEnd = new Event('transitionend', { bubbles: true })
    Object.defineProperty(opacityEnd, 'propertyName', { value: 'opacity' })
    cardD.dispatchEvent(opacityEnd)
    expect(cardD.classList.contains('d1-motionFlip--enter')).toBe(false)

    flushNextFrame()
    expect(host.rootElement.classList.contains('d1-motionFlip--freeze')).toBe(false)
    expect(host.rootElement.classList.contains('d1-motionFlip--go')).toBe(false)

    rectSpy.mockRestore()
    host.unmount()
  })
})
