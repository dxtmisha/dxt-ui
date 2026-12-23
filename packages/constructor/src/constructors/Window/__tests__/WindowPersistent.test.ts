// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { nextTick } from 'vue'
import { WindowPersistent } from '../WindowPersistent'
import type { WindowProps } from '../props'

describe('WindowPersistent', () => {
  let mockProps: Partial<WindowProps>
  let mockClasses: any
  let mockElement: any
  let mainElement: HTMLDivElement

  beforeEach(() => {
    mainElement = document.createElement('div')
    mockProps = {
      persistent: false
    }
    mockClasses = {
      list: {
        persistent: 'd1-window--persistent'
      }
    }
    mockElement = {
      getMain: vi.fn().mockReturnValue(mainElement)
    }
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should correctly check whether persistent is enabled via static is()', () => {
    expect(WindowPersistent.is()).toBe(false)
    expect(WindowPersistent.is({} as WindowProps)).toBe(false)
    expect(WindowPersistent.is({ persistent: false } as WindowProps)).toBe(false)
    expect(WindowPersistent.is({ persistent: true } as WindowProps)).toBe(true)
  })

  it('should ignore request to enable persistent animation if persistent prop is false', () => {
    const persistent = new WindowPersistent(mockProps as WindowProps, () => mockClasses, () => mockElement)
    persistent.onMounted()
    const result = persistent.on()

    expect(result).toBe(false)
    expect(persistent.item.value).toBe(false)
  })

  it('should enable persistent animation and add class/event listener if persistent prop is true', async () => {
    mockProps.persistent = true
    const persistent = new WindowPersistent(mockProps as WindowProps, () => mockClasses, () => mockElement)
    persistent.onMounted()

    // Spy on event listener
    const addEventListenerSpy = vi.spyOn(mainElement, 'addEventListener')

    const result = persistent.on()
    expect(result).toBe(true)
    expect(persistent.item.value).toBe(true)

    await nextTick()

    expect(mainElement.classList.contains('d1-window--persistent')).toBe(true)
    expect(addEventListenerSpy).toHaveBeenCalledWith('animationend', expect.any(Function))
  })

  it('should disable persistent animation, remove class, and clean up listener', async () => {
    mockProps.persistent = true
    const persistent = new WindowPersistent(mockProps as WindowProps, () => mockClasses, () => mockElement)
    persistent.onMounted()

    persistent.on()
    await nextTick()

    const removeEventListenerSpy = vi.spyOn(mainElement, 'removeEventListener')
    persistent.disabled()
    await nextTick()

    expect(persistent.item.value).toBe(false)
    expect(mainElement.classList.contains('d1-window--persistent')).toBe(false)
    expect(removeEventListenerSpy).toHaveBeenCalledWith('animationend', expect.any(Function))

    persistent.onUnmounted()
  })

  it('should clean up event listener on animationend', async () => {
    mockProps.persistent = true
    const persistent = new WindowPersistent(mockProps as WindowProps, () => mockClasses, () => mockElement)
    persistent.onMounted()

    persistent.on()
    await nextTick()

    const removeEventListenerSpy = vi.spyOn(mainElement, 'removeEventListener')

    // Dispatch animationend event
    const animationEndEvent = new Event('animationend')
    mainElement.dispatchEvent(animationEndEvent)

    await nextTick()

    expect(persistent.item.value).toBe(false)
    expect(removeEventListenerSpy).toHaveBeenCalledWith('animationend', expect.any(Function))
  })

  it('should safely handle onUnmounted when element getter returns undefined', () => {
    mockProps.persistent = true
    const persistent = new WindowPersistent(
      mockProps as WindowProps,
      () => mockClasses,
      () => undefined as any
    )

    expect(() => persistent.onUnmounted()).not.toThrow()
  })

  it('should allow the animation again when animationend never fires', async () => {
    vi.useFakeTimers()
    const main = document.createElement('div')
    const persistent = new WindowPersistent(
      { persistent: true },
      () => ({ list: { persistent: 'persistent' } }) as any,
      () => ({ getMain: () => main }) as any
    )
    persistent.onMounted()
    persistent.on()
    await vi.advanceTimersByTimeAsync(1100)

    expect(persistent.item.value).toBe(false)
    expect(main.classList.contains('persistent')).toBe(false)
    persistent.onUnmounted()
    vi.useRealTimers()
  })
})
