// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ref, nextTick } from 'vue'

import { WindowStatic } from '../WindowStatic'
import type { WindowProps } from '../props'

const instances: WindowStatic[] = []

function createWindowStatic(
  initialProperties: Partial<WindowProps>,
  mockElement: any
) {
  const reactiveProperties = ref({
    staticMode: false,
    ...initialProperties
  })

  const windowStatic = new WindowStatic(
    reactiveProperties.value as unknown as WindowProps,
    () => mockElement
  )
  windowStatic.onMounted()
  instances.push(windowStatic)
  return { windowStatic, reactiveProperties }
}

describe('WindowStatic', () => {
  let mockElement: any
  let mainElement: HTMLDivElement

  beforeEach(() => {
    mainElement = document.createElement('div')
    mockElement = {
      getMain: vi.fn().mockReturnValue(mainElement),
      getTypeBody: vi.fn((element: HTMLElement | undefined = mockElement.getMain()) => (
        element
          ? window.getComputedStyle(element).getPropertyValue('--sys-type-body').trim()
          : ''
      ))
    }

    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => callback(0))
  })

  afterEach(() => {
    instances.splice(0).forEach(instance => instance.onUnmounted())
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('should return is() based on staticMode prop', () => {
    expect(WindowStatic.is()).toBe(false)
    expect(WindowStatic.is({} as WindowProps)).toBe(false)
    expect(WindowStatic.is({ staticMode: true } as WindowProps)).toBe(true)

    const { windowStatic } = createWindowStatic({ staticMode: false }, mockElement)
    expect(windowStatic.is()).toBe(false)

    const { windowStatic: windowStaticActive } = createWindowStatic({ staticMode: true }, mockElement)
    expect(windowStaticActive.is()).toBe(true)
  })

  it('should start and stop resize listeners on prop staticMode change', async () => {
    const { windowStatic, reactiveProperties } = createWindowStatic({ staticMode: false }, mockElement)

    // Initially listener should not start
    expect(windowStatic.is()).toBe(false)

    // Toggle staticMode
    reactiveProperties.value.staticMode = true
    await nextTick()

    expect(windowStatic.is()).toBe(true)
  })

  it('should set item value to true if element styling computed matches --STATIC--', () => {
    vi.spyOn(window, 'getComputedStyle').mockImplementation((_element: any) => {
      return {
        getPropertyValue: (property: string) => {
          if (property === '--sys-type-body') {
            return '--STATIC--'
          }
          return ''
        }
      } as any
    })

    const { windowStatic } = createWindowStatic({ staticMode: true }, mockElement)

    // Dispatch resize event
    const resizeEvent = new Event('resize')
    window.dispatchEvent(resizeEvent)

    expect(windowStatic.item.value).toBe(true)
  })

  it('should cancel deferred animation frame and stop resize EventItem on unmount', async () => {
    const queuedFrames = new Map<number, FrameRequestCallback>()
    let nextFrameId = 30

    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      const id = nextFrameId++
      queuedFrames.set(id, callback)
      return id
    })
    const cancelFrameSpy = vi.fn((id: number) => {
      queuedFrames.delete(id)
    })
    vi.stubGlobal('cancelAnimationFrame', cancelFrameSpy)

    const { windowStatic, reactiveProperties } = createWindowStatic({ staticMode: true }, mockElement)
    expect(queuedFrames.size).toBe(1)

    // Toggle false -> true to start managed resize EventItem
    reactiveProperties.value.staticMode = false
    await nextTick()
    reactiveProperties.value.staticMode = true
    await nextTick()

    windowStatic.onUnmounted()
    expect(cancelFrameSpy).toHaveBeenCalledWith(30)
    expect(queuedFrames.size).toBe(0)

    const getComputedStyleSpy = vi.spyOn(window, 'getComputedStyle')
    window.dispatchEvent(new Event('resize'))
    expect(getComputedStyleSpy).not.toHaveBeenCalled()
  })

  it('should attach resize listener immediately on mount when staticMode is true and reset item.value when disabled', async () => {
    let typeBodyValue = ''
    vi.spyOn(window, 'getComputedStyle').mockImplementation((() => ({
      getPropertyValue: (property: string) => property === '--sys-type-body' ? typeBodyValue : ''
    })) as unknown as typeof window.getComputedStyle)

    const { windowStatic, reactiveProperties } = createWindowStatic({ staticMode: true }, mockElement)
    expect(windowStatic.item.value).toBe(false)

    // Responsive breakpoint change on resize updates item.value without prop toggle
    typeBodyValue = '--STATIC--'
    window.dispatchEvent(new Event('resize'))
    expect(windowStatic.item.value).toBe(true)

    // Disabling staticMode resets item.value to false and stops listening to resize
    reactiveProperties.value.staticMode = false
    await nextTick()
    expect(windowStatic.item.value).toBe(false)

    window.dispatchEvent(new Event('resize'))
    expect(windowStatic.item.value).toBe(false)
  })
})
