// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ref } from 'vue'
import { WindowElement } from '../WindowElement'
import { WindowOpen } from '../WindowOpen'
import type { WindowClassesData } from '../WindowClassesData'
import type { WindowProps } from '../props'

const frameState = vi.hoisted(() => ({
  useRealFrame: false,
  next: undefined as (() => boolean) | undefined,
  callback: undefined as (() => void) | undefined,
  immediate: true
}))

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual('@dxtmisha/functional') as any
  return {
    ...actual,
    frame: (callback: () => void, next?: () => boolean, end?: () => void) => {
      if (frameState.useRealFrame) {
        return actual.frame(callback, next, end)
      }
      frameState.next = next
      frameState.callback = callback
      if (frameState.immediate) {
        callback()
      }
    }
  }
})

describe('WindowOpen', () => {
  let mockProps: Partial<WindowProps>
  let isMountedRef: any
  let mockClient: any
  let mockHook: any
  let mockElement: any
  let mockTabIndex: any
  let mockStatus: any
  let mockFlash: any
  let mockCoordinates: any
  let mockPosition: any
  let mockOrigin: any
  let mockEmit: any
  let mockStyles: any

  let windowOpen: WindowOpen

  let mainElement: HTMLDivElement
  let bodyElement: HTMLDivElement

  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => callback(0))

    mainElement = document.createElement('div')
    bodyElement = document.createElement('div')
    mainElement.appendChild(bodyElement)
    document.body.appendChild(mainElement)

    mockProps = {
      staticMode: false,
      inDom: false,
      embedded: false
    }
    isMountedRef = ref(true)
    mockClient = {
      reset: vi.fn()
    }
    mockHook = {
      before: vi.fn().mockResolvedValue(true),
      preparation: vi.fn().mockResolvedValue(undefined),
      opening: vi.fn().mockResolvedValue(undefined),
      closing: vi.fn().mockResolvedValue(undefined)
    }
    mockElement = new WindowElement(
      mockProps as WindowProps,
      ref(mainElement),
      () => ({} as WindowClassesData)
    )
    vi.spyOn(mockElement, 'getMain').mockReturnValue(mainElement)
    vi.spyOn(mockElement, 'getBody').mockReturnValue(bodyElement)
    vi.spyOn(mockElement, 'isMain').mockReturnValue(true)
    vi.spyOn(mockElement, 'getTypeBody')
    vi.spyOn(mockElement, 'isMenuType')
    mockTabIndex = {
      updateOldElement: vi.fn(),
      goTo: vi.fn(),
      reset: vi.fn()
    }
    mockStatus = {
      toDisplay: vi.fn(),
      update: vi.fn(),
      toPreparation: vi.fn(),
      toFlash: vi.fn(),
      toOpen: vi.fn(),
      toHide: vi.fn(),
      toClose: vi.fn(),
      isHide: vi.fn().mockReturnValue(false),
      isOpen: vi.fn().mockReturnValue(true)
    }
    mockFlash = {
      isClose: vi.fn().mockReturnValue(true),
      isControl: vi.fn().mockReturnValue(false),
      isOpen: vi.fn().mockReturnValue(false)
    }
    mockCoordinates = {
      reset: vi.fn(),
      updateLocation: vi.fn().mockReturnValue(false)
    }
    mockPosition = {
      updateScroll: vi.fn(),
      updateBody: vi.fn(),
      update: vi.fn()
    }
    mockOrigin = {
      reset: vi.fn(),
      update: vi.fn()
    }
    mockEmit = {
      on: vi.fn()
    }
    mockStyles = {
      updateType: vi.fn(),
      update: vi.fn()
    }

    windowOpen = new WindowOpen(
      mockProps as WindowProps,
      () => mockClient,
      () => mockCoordinates,
      () => mockElement,
      () => mockEmit,
      () => mockFlash,
      () => mockHook,
      () => mockOrigin,
      () => mockPosition,
      () => mockStatus,
      () => mockStyles,
      () => mockTabIndex,
      isMountedRef
    )
    windowOpen.onMounted()
  })

  afterEach(() => {
    frameState.useRealFrame = false
    frameState.next = undefined
    frameState.callback = undefined
    frameState.immediate = true
    document.body.innerHTML = ''
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('should compute inDom based on open item state and props', async () => {
    expect(windowOpen.inDom).toBe(false)

    // open item state is set to true
    await windowOpen.setOpen(true)
    expect(windowOpen.inDom).toBe(true)

    // Reset open
    await windowOpen.setOpen(false)
    mockProps.staticMode = true
    expect(windowOpen.inDom).toBe(true)
  })

  it('should toggle window to open and trigger state functions and positioning updates', async () => {
    // Initially closed
    expect(windowOpen.item.value).toBe(false)

    await windowOpen.toggle()
    for (let index = 0; index < 10; index++) {
      await Promise.resolve()
    }

    expect(mockHook.before).toHaveBeenCalledWith(true)
    expect(windowOpen.item.value).toBe(true)
    expect(mockStatus.toDisplay).toHaveBeenCalled()
    expect(mockPosition.updateScroll).toHaveBeenCalled()
    expect(mockStatus.toPreparation).toHaveBeenCalled()
    expect(mockStatus.toFlash).toHaveBeenCalled()
    expect(mockEmit.on).toHaveBeenCalledWith(true)
  })

  it('should toggle window to close', async () => {
    // Open window first
    await windowOpen.setOpen(true)

    // Trigger close via toggle
    await windowOpen.toggle()

    expect(mockClient.reset).toHaveBeenCalled()
    // It should request close animation frame to set hide status
    expect(mockStatus.toHide).toHaveBeenCalled()
  })

  it('should handle checkInDom and auto close if element is missing from document body', async () => {
    // Opened
    await windowOpen.setOpen(true)

    // mock main element is NOT in document body
    mockElement.getMain.mockReturnValue(document.createElement('div'))

    const isPresent = await windowOpen.checkInDom()
    expect(isPresent).toBe(false)
    expect(windowOpen.item.value).toBe(false)
    expect(windowOpen.openEnd.value).toBe(false)
  })

  it('should increment clicks via pressed() and reset via resetClicks()', () => {
    expect(windowOpen.isClicks()).toBe(false)

    windowOpen.pressed()
    expect(windowOpen.isClicks()).toBe(true)

    windowOpen.resetClicks()
    expect(windowOpen.isClicks()).toBe(false)
  })

  it('should cancel pending animation frames, timeouts and interval on unmount', async () => {
    const queuedFrames: FrameRequestCallback[] = []
    let nextFrameId = 1

    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      queuedFrames.push(callback)
      return nextFrameId++
    })
    const cancelFrameSpy = vi.fn()
    vi.stubGlobal('cancelAnimationFrame', cancelFrameSpy)

    const togglePromise = windowOpen.toggle()
    await Promise.resolve()
    await Promise.resolve()
    await Promise.resolve()

    // Unmount before queued rAFs execute
    isMountedRef.value = false
    windowOpen.onUnmounted()
    await togglePromise

    expect(cancelFrameSpy).toHaveBeenCalled()

    // Flush queued rAFs and timers — openEnd must remain false and emit must not run
    queuedFrames.splice(0).forEach(callback => callback(0))
    vi.runAllTimers()
    await Promise.resolve()

    expect(windowOpen.openEnd.value).toBe(false)
    expect(mockEmit.on).not.toHaveBeenCalled()
  })

  it('should prevent stale toClose timeout from closing a reopened window', async () => {
    let resolveClosing!: () => void
    mockHook.closing.mockImplementation(() => new Promise<void>((resolve) => {
      resolveClosing = resolve
    }))

    await windowOpen.setOpen(true)
    mockFlash.isOpen.mockReturnValue(true)

    // Start close flow (schedules 48ms toClose timeout)
    await windowOpen.toggle()
    expect(mockStatus.toClose).toHaveBeenCalled()

    // Let 48ms timeout run until it awaits hook.closing()
    vi.advanceTimersByTime(48)
    await Promise.resolve()
    await Promise.resolve()
    expect(windowOpen.item.value).toBe(false)

    // Reopen while stale toClose is still awaiting hook.closing()
    await windowOpen.open()
    for (let index = 0; index < 10; index++) {
      await Promise.resolve()
    }

    // Resolve stale closing hook — must NOT overwrite reopened state
    resolveClosing()
    await Promise.resolve()
    await Promise.resolve()

    expect(windowOpen.item.value).toBe(true)
    expect(mockEmit.on).not.toHaveBeenCalledWith(false)
  })

  it('should detect --MENU-- mode via computed style and fallback to adaptive="menu"', async () => {
    const getComputedStyleSpy = vi.spyOn(window, 'getComputedStyle')

    getComputedStyleSpy.mockReturnValue({
      getPropertyValue: () => '--MENU--'
    } as any)

    await windowOpen.setOpen(true)
    await windowOpen.watchPosition()
    expect(windowOpen.isMenu.value).toBe(true)
    expect(mockStyles.updateType).toHaveBeenCalledWith(true)

    getComputedStyleSpy.mockReturnValue({
      getPropertyValue: () => '--MENU-WINDOW--'
    } as any)
    await windowOpen.watchPosition()
    expect(windowOpen.isMenu.value).toBe(false)
    expect(mockStyles.updateType).toHaveBeenCalledWith(false)

    // Fallback in non-CSS environments (e.g. jsdom) when computed property is empty
    getComputedStyleSpy.mockReturnValue({
      getPropertyValue: () => ''
    } as any)
    mockProps.adaptive = 'menu'
    await windowOpen.watchPosition()
    expect(windowOpen.isMenu.value).toBe(true)
  })

  it('keeps one coordinate loop across repeated context menu moves and reopening', async () => {
    frameState.useRealFrame = true
    mockProps.adaptive = 'menu'
    const queue: FrameRequestCallback[] = []
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => queue.push(callback))
    const readStyle = vi.spyOn(window, 'getComputedStyle')

    await windowOpen.setOpen(true)
    await windowOpen.watchPosition()
    for (let repeat = 0; repeat < 5; repeat++) {
      await windowOpen.reset().watchPosition()
    }

    expect(mockPosition.update).toHaveBeenCalledTimes(6)
    expect(queue).toHaveLength(1)
    readStyle.mockClear()
    mockPosition.update.mockClear()
    queue.shift()?.(16)
    expect(readStyle).toHaveBeenCalledOnce()
    expect(mockPosition.update).toHaveBeenCalledOnce()
    expect(queue).toHaveLength(1)

    const stale = queue.shift()
    mockFlash.isOpen.mockReturnValue(true)
    await windowOpen.close()
    await vi.runAllTimersAsync()
    expect(windowOpen.item.value).toBe(false)
    await windowOpen.setOpen(true)
    await windowOpen.watchPosition()
    stale?.(32)
    expect(queue).toHaveLength(1)
    await windowOpen.watchPosition()
    expect(queue).toHaveLength(1)

    await windowOpen.close()
    queue.shift()?.(48)
    expect(queue).toHaveLength(0)
  })

  it('should stop the coordinates frame loop on unmount even when the mounted flag stays true', async () => {
    await windowOpen.setOpen(true)
    await windowOpen.watchPosition()

    expect(frameState.next?.()).toBe(true)

    // DesignLogicAbstract keeps isMounted true after unmount, so the loop must rely on the sequence token
    windowOpen.onUnmounted()

    expect(isMountedRef.value).toBe(true)
    expect(frameState.next?.()).toBe(false)
  })

  it('should stop the coordinates frame loop as soon as closing starts', async () => {
    await windowOpen.setOpen(true)
    await windowOpen.watchPosition()

    expect(frameState.next?.()).toBe(true)

    await windowOpen.close()

    expect(frameState.next?.()).toBe(false)
  })

  it('should abort toggle if unmounted while before hook is pending even when isMounted remains true', async () => {
    let resolveBefore!: (value: boolean) => void
    mockHook.before.mockImplementation(() => new Promise<boolean>((resolve) => {
      resolveBefore = resolve
    }))

    const togglePromise = windowOpen.toggle()

    // Unmount while async before hook is still unresolved
    windowOpen.onUnmounted()
    resolveBefore(true)
    await togglePromise

    vi.advanceTimersByTime(1000)

    expect(windowOpen.item.value).toBe(false)
    expect(mockStatus.toDisplay).not.toHaveBeenCalled()
    expect(mockEmit.on).not.toHaveBeenCalled()
  })

  it('should auto-reset consecutive clicks after 128ms and cancel clicks timer on unmount', () => {
    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')

    windowOpen.pressed()
    expect(windowOpen.isClicks()).toBe(true)

    vi.advanceTimersByTime(127)
    expect(windowOpen.isClicks()).toBe(true)

    vi.advanceTimersByTime(1)
    expect(windowOpen.isClicks()).toBe(false)

    // Verify unmount cancels active clicks reset timeout
    windowOpen.pressed()
    clearTimeoutSpy.mockClear()
    windowOpen.onUnmounted()
    expect(clearTimeoutSpy).toHaveBeenCalled()
  })

  it('should keep inDom true after first open when props.inDom is enabled', async () => {
    mockProps.inDom = true
    expect(windowOpen.inDom).toBe(false)

    await windowOpen.setOpen(true)
    expect(windowOpen.inDom).toBe(true)

    await windowOpen.setOpen(false)
    expect(windowOpen.inDom).toBe(true)
  })

  it('should handle closeForEvent for hide and non-open states', () => {
    mockStatus.isHide.mockReturnValue(true)
    windowOpen.closeForEvent()
    expect(mockStatus.toClose).toHaveBeenCalled()

    mockStatus.isHide.mockReturnValue(false)
    mockStatus.isOpen.mockReturnValue(false)
    windowOpen.closeForEvent()
    expect(mockHook.closing).toHaveBeenCalled()
  })

  it('should handle closeForEvent only for main and body elements and ignore bubbling child transitionend', () => {
    const childElement = document.createElement('button')
    bodyElement.appendChild(childElement)
    const bubblingEvent = new Event('transitionend', { bubbles: true })
    Object.defineProperty(bubblingEvent, 'target', { value: childElement })

    mockStatus.isHide.mockReturnValue(true)
    windowOpen.closeForEvent(bubblingEvent)
    expect(mockStatus.toClose).not.toHaveBeenCalled()

    mockStatus.isHide.mockReturnValue(false)
    mockStatus.isOpen.mockReturnValue(false)
    windowOpen.closeForEvent(bubblingEvent)
    expect(mockHook.closing).not.toHaveBeenCalled()

    const selfMainEvent = new Event('transitionend')
    Object.defineProperty(selfMainEvent, 'target', { value: mainElement })
    mockStatus.isHide.mockReturnValue(true)
    windowOpen.closeForEvent(selfMainEvent)
    expect(mockStatus.toClose).toHaveBeenCalledTimes(1)

    const selfBodyEvent = new Event('transitionend', { bubbles: true })
    Object.defineProperty(selfBodyEvent, 'target', { value: bodyElement })
    windowOpen.closeForEvent(selfBodyEvent)
    expect(mockStatus.toClose).toHaveBeenCalledTimes(2)

    mockStatus.isHide.mockReturnValue(false)
    mockStatus.isOpen.mockReturnValue(false)
    windowOpen.closeForEvent(selfBodyEvent)
    expect(mockHook.closing).toHaveBeenCalledTimes(1)
  })

  it('should save previously focused element when opening via toggle() and not when closing', async () => {
    windowOpen.onMounted()

    await windowOpen.open()
    expect(mockTabIndex.updateOldElement).toHaveBeenCalledTimes(1)

    mockTabIndex.updateOldElement.mockClear()
    mockFlash.isOpen.mockReturnValue(true)
    await windowOpen.close()
    expect(mockTabIndex.updateOldElement).not.toHaveBeenCalled()
  })

  it('should call toClose immediately when closing during display/preparation (not yet open)', async () => {
    await windowOpen.setOpen(true)
    mockStatus.isOpen.mockReturnValue(false)
    mockFlash.isOpen.mockReturnValue(false)

    await windowOpen.close()

    expect(mockStatus.toClose).toHaveBeenCalledTimes(1)
    expect(mockStatus.toHide).not.toHaveBeenCalled()

    vi.advanceTimersByTime(48)
    await Promise.resolve()
    await Promise.resolve()

    expect(windowOpen.item.value).toBe(false)
    expect(mockEmit.on).toHaveBeenCalledWith(false)
  })

  it('should allow reopening via set(true) while closing animation (hide) is in progress', async () => {
    await windowOpen.setOpen(true)
    mockStatus.isHide.mockReturnValue(true)

    await windowOpen.open()
    for (let index = 0; index < 10; index++) {
      await Promise.resolve()
    }

    expect(mockHook.before).toHaveBeenCalledWith(true)
    expect(mockStatus.toDisplay).toHaveBeenCalled()
    expect(windowOpen.item.value).toBe(true)
  })

  it('should keep item.value true during hide when set(true) reopen is rejected by beforeOpening', async () => {
    await windowOpen.setOpen(true)
    mockStatus.isHide.mockReturnValue(true)

    let resolveBefore!: (allowed: boolean) => void
    mockHook.before.mockImplementation(() => new Promise<boolean>((resolve) => {
      resolveBefore = resolve
    }))

    const reopenPromise = windowOpen.open()
    // DOM must stay mounted while beforeOpening is pending so transitionend can still complete
    expect(windowOpen.item.value).toBe(true)

    resolveBefore(false)
    await reopenPromise

    expect(windowOpen.item.value).toBe(true)
    expect(mockStatus.toDisplay).not.toHaveBeenCalled()
  })

  it('should allow reopening via set(true) while toClose timeout is still pending after closing during display/preparation', async () => {
    await windowOpen.setOpen(true)
    mockStatus.isOpen.mockReturnValue(false)
    mockFlash.isOpen.mockReturnValue(false)

    // Enter toClose() where status becomes close while item.value remains true for 48ms
    await windowOpen.close()
    expect(mockStatus.toClose).toHaveBeenCalledTimes(1)

    // Immediately reopen before 48ms timeout completes (isHide() is false here)
    mockStatus.isHide.mockReturnValue(false)
    await windowOpen.open()
    for (let index = 0; index < 10; index++) {
      await Promise.resolve()
    }

    // Even after 48ms elapses, the stale toClose timer must be canceled and the window must stay open
    vi.advanceTimersByTime(60)
    await Promise.resolve()

    expect(mockHook.before).toHaveBeenLastCalledWith(true)
    expect(mockStatus.toDisplay).toHaveBeenCalled()
    expect(windowOpen.item.value).toBe(true)
  })

  it('should call updateType before position.update in watchPosition', async () => {
    const callOrder: string[] = []

    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      getPropertyValue: () => '--MENU--'
    } as any)
    mockStyles.updateType.mockImplementation(() => {
      callOrder.push('updateType')
    })
    mockPosition.update.mockImplementation(() => {
      callOrder.push('position.update')
      return false
    })

    await windowOpen.setOpen(true)
    await windowOpen.watchPosition()

    expect(callOrder[0]).toBe('updateType')
    expect(callOrder[1]).toBe('position.update')
  })

  it('should recalculate origin in watchCoordinates when position shifts before preparation, and lock it after preparation', async () => {
    frameState.immediate = false

    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      getPropertyValue: () => '--MENU--'
    } as any)

    const queuedFrames: FrameRequestCallback[] = []
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      queuedFrames.push(callback)
      return queuedFrames.length
    })

    await windowOpen.toggle()

    // Flush frame 1: runs watchPosition() and schedules frame 2
    queuedFrames.shift()?.(0)
    await Promise.resolve()
    await Promise.resolve()
    await Promise.resolve()
    await Promise.resolve()

    expect(frameState.callback).toBeDefined()
    mockOrigin.update.mockClear()
    mockStyles.update.mockClear()
    mockPosition.update.mockReturnValue(true)

    // Simulate layout shift on frame 2 before toPreparation()
    frameState.callback?.()
    expect(mockPosition.update).toHaveBeenCalled()
    expect(mockOrigin.update).toHaveBeenCalledTimes(1)
    expect(mockStyles.update).toHaveBeenCalledTimes(2)

    // Flush frame 2 (sets originLocked = true and calls toPreparation)
    queuedFrames.shift()?.(0)
    await Promise.resolve()

    expect(mockStatus.toPreparation).toHaveBeenCalled()
    mockOrigin.update.mockClear()

    // Simulate position shift after preparation — origin must NOT be recalculated with scaled rect
    frameState.callback?.()
    expect(mockOrigin.update).not.toHaveBeenCalled()
  })

  it('should ignore a late beforeOpening approval after set(false) cancels the request', async () => {
    let resolveBefore!: (allowed: boolean) => void
    mockHook.before.mockImplementation(() => new Promise<boolean>((resolve) => {
      resolveBefore = resolve
    }))

    const openPromise = windowOpen.set(true)
    expect(mockHook.before).toHaveBeenCalledWith(true)

    await windowOpen.set(false)
    resolveBefore(true)
    await openPromise

    vi.advanceTimersByTime(1000)

    expect(windowOpen.item.value).toBe(false)
    expect(mockStatus.toDisplay).not.toHaveBeenCalled()
    expect(mockEmit.on).not.toHaveBeenCalled()
  })

  it('should ignore a late beforeClosing approval after set(true) keeps the window open', async () => {
    await windowOpen.setOpen(true)

    let resolveBefore!: (allowed: boolean) => void
    mockHook.before.mockImplementation(() => new Promise<boolean>((resolve) => {
      resolveBefore = resolve
    }))

    const closePromise = windowOpen.set(false)
    expect(mockHook.before).toHaveBeenCalledWith(false)

    await windowOpen.set(true)
    resolveBefore(true)
    await closePromise

    vi.advanceTimersByTime(1000)

    expect(windowOpen.item.value).toBe(true)
    expect(mockStatus.toHide).not.toHaveBeenCalled()
    expect(mockStatus.toClose).not.toHaveBeenCalled()
    expect(mockEmit.on).not.toHaveBeenCalled()
  })

  it('should ignore an earlier pending beforeOpening approval when a newer open request supersedes it', async () => {
    const resolvers: Array<(allowed: boolean) => void> = []
    mockHook.before.mockImplementation(() => new Promise<boolean>((resolve) => {
      resolvers.push(resolve)
    }))

    const firstOpen = windowOpen.open()
    const secondOpen = windowOpen.open()
    expect(resolvers).toHaveLength(2)

    // Resolving the first (superseded) request must not open the window
    resolvers[0]!(true)
    await firstOpen
    expect(windowOpen.item.value).toBe(false)
    expect(mockStatus.toDisplay).not.toHaveBeenCalled()

    // Resolving the latest request opens the window once
    resolvers[1]!(true)
    await secondOpen
    for (let index = 0; index < 10; index++) {
      await Promise.resolve()
    }

    expect(windowOpen.item.value).toBe(true)
    expect(mockStatus.toDisplay).toHaveBeenCalledTimes(1)
  })

  it('should open again when toggle is requested while the window is hiding', async () => {
    await windowOpen.setOpen(true)
    mockStatus.isHide.mockReturnValue(true)

    await windowOpen.toggle()

    expect(mockHook.before).toHaveBeenCalledWith(true)
  })

  it('should finish closing when transitionend never fires', async () => {
    await windowOpen.setOpen(true)
    await windowOpen.toggle()
    await vi.advanceTimersByTimeAsync(0)
    mockStatus.isHide.mockReturnValue(true)

    await vi.advanceTimersByTimeAsync(1100)

    expect(mockStatus.toClose).toHaveBeenCalled()
    expect(windowOpen.item.value).toBe(false)
  })

  it('should skip returning focus when closing due to switching to another window control', async () => {
    await windowOpen.setOpen(true)
    mockFlash.isControl.mockReturnValue(true)
    mockFlash.isOpen.mockReturnValue(true)

    await windowOpen.set(false)
    await vi.advanceTimersByTimeAsync(100)

    expect(mockTabIndex.reset).toHaveBeenCalledWith(false)
  })

  it('should return focus on normal close when not switching to another window control', async () => {
    await windowOpen.setOpen(true)
    mockFlash.isControl.mockReturnValue(false)
    mockFlash.isOpen.mockReturnValue(true)

    await windowOpen.set(false)
    await vi.advanceTimersByTimeAsync(100)

    expect(mockTabIndex.reset).toHaveBeenCalledWith(true)
  })
})
