// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ref } from 'vue'
import { WindowEvent } from '../WindowEvent'
import type { WindowProps } from '../props'

describe('WindowEvent', () => {
  let mockProps: Partial<WindowProps>
  let mockTabIndex: any
  let mockStatus: any
  let mockClient: any
  let mockFlash: any
  let mockOpen: any
  let mockVerification: any
  let windowEvent: WindowEvent

  beforeEach(() => {
    mockProps = {
      contextmenu: false,
      openOnArrowDown: true,
      embedded: false
    }
    mockTabIndex = {
      updateOldElement: vi.fn()
    }
    mockStatus = {
      item: ref('closed'),
      isOpen: vi.fn().mockReturnValue(false)
    }
    mockClient = {
      set: vi.fn()
    }
    mockFlash = {
      setControl: vi.fn()
    }
    mockOpen = {
      item: ref(false),
      closeForEvent: vi.fn()
    }
    mockVerification = {
      update: vi.fn()
    }

    windowEvent = new WindowEvent(
      mockProps as WindowProps,
      () => mockClient,
      () => mockFlash,
      () => mockOpen,
      () => mockStatus,
      () => mockTabIndex,
      () => mockVerification
    )
    windowEvent.onMounted()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should call verify and set coordinates on click if contextmenu option is false', async () => {
    const mouseEvent = {
      preventDefault: vi.fn(),
      clientX: 120,
      clientY: 240,
      target: document.createElement('div')
    } as unknown as MouseEvent

    await windowEvent.onClick(mouseEvent)

    expect(mockTabIndex.updateOldElement).toHaveBeenCalled()
    expect(mockClient.set).toHaveBeenCalledWith(120, 240)
    expect(mockVerification.update).toHaveBeenCalledWith(mouseEvent.target)
  })

  it('should not perform operations on click if contextmenu option is true', async () => {
    mockProps.contextmenu = true
    const mouseEvent = {
      clientX: 120,
      clientY: 240
    } as unknown as MouseEvent

    await windowEvent.onClick(mouseEvent)

    expect(mockClient.set).not.toHaveBeenCalled()
  })

  it('should call verify and set coordinates on contextmenu if contextmenu option is true', async () => {
    mockProps.contextmenu = true
    const contextEvent = {
      preventDefault: vi.fn(),
      clientX: 150,
      clientY: 250,
      target: document.createElement('div')
    } as unknown as MouseEvent

    await windowEvent.onContextmenu(contextEvent)

    expect(contextEvent.preventDefault).toHaveBeenCalled()
    expect(mockClient.set).toHaveBeenCalledWith(150, 250)
  })

  it('should handle enter keydown by triggering click when window is closed', async () => {
    const keydownEvent = {
      key: 'Enter',
      preventDefault: vi.fn(),
      clientX: 10,
      clientY: 20
    } as unknown as KeyboardEvent

    await windowEvent.onKeydown(keydownEvent)

    expect(keydownEvent.preventDefault).toHaveBeenCalled()
    expect(mockClient.set).toHaveBeenCalledWith(10, 20)
  })

  it('should trigger close on transitionend', () => {
    const transitionEvent = new Event('transitionend')
    windowEvent.onTransition(transitionEvent)
    expect(mockOpen.closeForEvent).toHaveBeenCalledWith(transitionEvent)
  })

  it('should start and stop global listeners based on open toggle', () => {
    mockOpen.item.value = true
    mockStatus.isOpen.mockReturnValue(true)

    // Spy on start and stop
    const startSpy = vi.spyOn(windowEvent, 'start')
    const stopSpy = vi.spyOn(windowEvent, 'stop')

    windowEvent.toggle()
    expect(startSpy).toHaveBeenCalled()

    mockOpen.item.value = false
    windowEvent.toggle()
    expect(stopSpy).toHaveBeenCalled()
  })

  it('should ignore Enter keydown during active IME composition', async () => {
    const composingEvent = {
      key: 'Enter',
      isComposing: true,
      preventDefault: vi.fn(),
      clientX: 10,
      clientY: 20
    } as unknown as KeyboardEvent

    await windowEvent.onKeydown(composingEvent)

    expect(composingEvent.preventDefault).not.toHaveBeenCalled()
    expect(mockVerification.update).not.toHaveBeenCalled()
  })

  it('should stop managed global EventItem and watchers via stopAll() on unmount', async () => {
    mockOpen.item.value = true
    mockStatus.isOpen.mockReturnValue(true)
    windowEvent.toggle()

    // Global body click triggers verification while mounted and open
    const target = document.createElement('div')
    document.body.appendChild(target)
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await Promise.resolve()
    expect(mockVerification.update).toHaveBeenCalled()

    mockVerification.update.mockClear()
    windowEvent.onUnmounted()

    // After unmount, body click must no longer invoke onGlobal
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await Promise.resolve()
    expect(mockVerification.update).not.toHaveBeenCalled()

    target.remove()
  })

  it('should verify newly focused activeElement on next animation frame when Tab is pressed while open', async () => {
    const queuedFrames: FrameRequestCallback[] = []
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      queuedFrames.push(callback)
      return queuedFrames.length
    })

    const controlButton = document.createElement('button')
    const menuItemButton = document.createElement('button')
    document.body.appendChild(controlButton)
    document.body.appendChild(menuItemButton)

    mockOpen.item.value = true
    controlButton.focus()

    await windowEvent.onKeydown({
      key: 'Tab',
      target: controlButton
    } as unknown as KeyboardEvent)

    // Verification must NOT run synchronously with departing controlButton
    expect(mockVerification.update).not.toHaveBeenCalled()

    // Focus moves into the menu before rAF runs
    menuItemButton.focus()
    queuedFrames.shift()?.(16)
    await Promise.resolve()

    expect(mockVerification.update).toHaveBeenCalledWith(menuItemButton)

    controlButton.remove()
    menuItemButton.remove()
    vi.unstubAllGlobals()
  })

  it.each([
    [true, 1],
    [false, 0]
  ])('should open by Shift+F10 only for a context menu window (%s)', async (contextmenu, count) => {
    const update = vi.fn()
    const client = { set: vi.fn(), update: vi.fn() }
    client.set.mockReturnValue(client)
    const event = new WindowEvent(
      { contextmenu },
      () => client as any,
      () => ({}) as any,
      () => ({ item: { value: false } }) as any,
      () => ({}) as any,
      () => ({ updateOldElement: vi.fn() }) as any,
      () => ({ update }) as any
    )
    const keydown = new KeyboardEvent('keydown', { key: 'F10', shiftKey: true, cancelable: true })
    document.createElement('button').dispatchEvent(keydown)
    Object.defineProperty(keydown, 'target', { value: document.createElement('button') })
    await event.onKeydown(keydown)

    expect(update).toHaveBeenCalledTimes(count)
    expect(keydown.defaultPrevented).toBe(contextmenu)
  })
})
