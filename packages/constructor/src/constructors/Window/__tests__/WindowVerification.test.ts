// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ref } from 'vue'
import { WindowElement } from '../WindowElement'
import { WindowVerification } from '../WindowVerification'
import type { WindowClassesData } from '../WindowClassesData'
import type { WindowProps } from '../props'

describe('WindowVerification', () => {
  let mockProps: Partial<WindowProps>
  let isMountedRef: any
  let mockPersistent: any
  let mockClasses: any
  let mockElement: any
  let mockStatic: any
  let mockOpen: any

  let targetElement: HTMLDivElement

  beforeEach(() => {
    targetElement = document.createElement('div')
    document.body.appendChild(targetElement)

    mockProps = {
      disabled: false,
      contextmenu: false
    }
    isMountedRef = ref(true)
    mockPersistent = {
      on: vi.fn().mockReturnValue(false)
    }
    mockClasses = {
      findMain: vi.fn(),
      findControl: vi.fn(),
      findControlByElement: vi.fn(),
      findBody: vi.fn(),
      findBodyOther: vi.fn(),
      getClassStatus: vi.fn((status: string) => `d1-window[data-status="${status}"]`),
      getSelectorControl: vi.fn().mockReturnValue('.d1-window__control'),
      list: {
        controlStatic: 'd1-window--control-static',
        controlOpenOnly: 'd1-window--control-open-only',
        persistent: 'd1-window--persistent',
        static: 'd1-window--static',
        close: 'd1-window--close',
        control: 'd1-window__control',
        block: 'd1-window--block',
        blockChildren: 'd1-window--block-children',
        blockOther: 'd1-window--block-other'
      },
      isWindow: vi.fn().mockReturnValue(false),
      getId: vi.fn().mockReturnValue('window-123')
    }
    const mainElement = document.createElement('div')
    mockElement = new WindowElement(
      mockProps as WindowProps,
      ref(mainElement),
      () => ({} as WindowClassesData)
    )
    vi.spyOn(mockElement, 'getMain').mockReturnValue(mainElement)
    vi.spyOn(mockElement, 'getTypeBody')
    vi.spyOn(mockElement, 'isMenuType')
    mockStatic = {
      item: ref(false)
    }
    mockOpen = {
      isClicks: vi.fn().mockReturnValue(false),
      pressed: vi.fn(),
      reset: vi.fn().mockReturnThis(),
      watchPosition: vi.fn().mockResolvedValue(undefined),
      item: ref(false),
      toggle: vi.fn().mockResolvedValue(undefined)
    }
  })

  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('should call toggle() if window is closed and enabled', async () => {
    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    await verification.update(targetElement)

    expect(mockOpen.pressed).toHaveBeenCalled()
    expect(mockOpen.toggle).toHaveBeenCalled()
  })

  it('should ignore verification updates if target is not in body', async () => {
    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    const orphanElement = document.createElement('div')
    await verification.update(orphanElement)

    expect(mockOpen.pressed).not.toHaveBeenCalled()
  })

  it('should ignore verification updates if disabled option is true', async () => {
    mockProps.disabled = true
    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    await verification.update(targetElement)

    expect(mockOpen.toggle).not.toHaveBeenCalled()
  })

  it('should not reopen a closed window or run pending child timer after unmount', async () => {
    vi.useFakeTimers()
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0)
      return 1
    })

    const parentWindow = document.createElement('div')
    parentWindow.className = 'd1-window'
    parentWindow.dataset.window = 'window-123'
    const childControl = document.createElement('button')
    parentWindow.appendChild(childControl)
    document.body.appendChild(parentWindow)

    const childWindow = document.createElement('div')
    childWindow.className = 'd1-window'
    childWindow.dataset.window = 'child-id'
    childWindow.dataset.status = 'close'
    targetElement.appendChild(childWindow)

    mockOpen.item.value = true
    mockClasses.findMain.mockImplementation((element?: HTMLElement) => {
      if (element === childControl) {
        return parentWindow
      }
      if (element === targetElement || element === childWindow) {
        return childWindow
      }
      return undefined
    })
    mockClasses.findControlByElement.mockReturnValue(childControl)
    mockElement.getMain.mockReturnValue(document.createElement('div'))

    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    await verification.update(targetElement)

    // Window closes before 40ms child check executes
    mockOpen.item.value = false
    vi.advanceTimersByTime(100)
    await Promise.resolve()

    expect(mockOpen.toggle).not.toHaveBeenCalled()

    // Also verify cleanup on unmount
    mockOpen.item.value = true
    mockOpen.resetClicks = undefined
    mockOpen.isClicks.mockReturnValue(false)
    await verification.update(targetElement)
    verification.onUnmounted()

    vi.advanceTimersByTime(100)
    await Promise.resolve()
    expect(mockOpen.toggle).not.toHaveBeenCalled()

    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('should skip update when clicks are active, unmounted, or staticMode is active', async () => {
    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    mockOpen.isClicks.mockReturnValue(true)
    await verification.update(targetElement)
    expect(mockOpen.pressed).not.toHaveBeenCalled()

    mockOpen.isClicks.mockReturnValue(false)
    isMountedRef.value = false
    await verification.update(targetElement)
    expect(mockOpen.pressed).not.toHaveBeenCalled()

    isMountedRef.value = true
    mockProps.staticMode = true
    mockStatic.item.value = true
    await verification.update(targetElement)
    expect(mockOpen.pressed).not.toHaveBeenCalled()
  })

  it('should keep open window open for openOnly and blockOther targets', async () => {
    mockOpen.item.value = true
    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    targetElement.className = 'd1-window--control-open-only'
    await verification.update(targetElement)
    expect(mockOpen.toggle).not.toHaveBeenCalled()

    targetElement.className = ''
    mockClasses.findBodyOther.mockReturnValue(document.createElement('div'))
    await verification.update(targetElement)
    expect(mockOpen.toggle).not.toHaveBeenCalled()
  })

  it('should reposition instead of closing when contextmenu control is clicked while open', async () => {
    mockOpen.item.value = true
    mockProps.contextmenu = true
    targetElement.className = 'd1-window__control'

    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    await verification.update(targetElement)
    expect(mockOpen.reset).toHaveBeenCalled()
    expect(mockOpen.watchPosition).toHaveBeenCalled()
    expect(mockOpen.toggle).not.toHaveBeenCalled()
  })

  it('should handle backdrop clicks with persistent and blockChildren guards', async () => {
    const mainElement = document.createElement('div')
    document.body.appendChild(mainElement)
    mockElement.getMain.mockReturnValue(mainElement)
    mockClasses.findMain.mockReturnValue(mainElement)
    mockOpen.item.value = true

    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    // Persistent blocks closing when persistent.on() returns true
    mockProps.persistent = true
    mockPersistent.on.mockReturnValue(true)
    await verification.update(mainElement)
    expect(mockOpen.toggle).not.toHaveBeenCalled()

    // Non-persistent closes on backdrop click
    mockProps.persistent = false
    await verification.update(mainElement)
    expect(mockOpen.toggle).toHaveBeenCalledTimes(1)

    // Blocked when body contains blockChildren element
    const bodyElement = document.createElement('div')
    const blocker = document.createElement('div')
    blocker.className = 'd1-window--block-children'
    bodyElement.appendChild(blocker)
    mockClasses.findBody.mockReturnValue(bodyElement)
    mockOpen.toggle.mockClear()

    await verification.update(mainElement)
    expect(mockOpen.toggle).not.toHaveBeenCalled()

    // A list or navigation rail with an expanded group also uses data-status and does not block
    const expandedGroup = document.createElement('div')
    expandedGroup.dataset.status = 'open'
    bodyElement.innerHTML = ''
    bodyElement.appendChild(expandedGroup)
    await verification.update(mainElement)
    expect(mockOpen.toggle).toHaveBeenCalledTimes(1)
    mockOpen.toggle.mockClear()

    // Blocked when body contains an open embedded child window ([data-status="open"] or "flash")
    const openChild = document.createElement('div')
    openChild.className = 'd1-window'
    openChild.dataset.status = 'open'
    bodyElement.innerHTML = ''
    bodyElement.appendChild(openChild)
    await verification.update(mainElement)
    expect(mockOpen.toggle).not.toHaveBeenCalled()

    openChild.dataset.status = 'flash'
    await verification.update(mainElement)
    expect(mockOpen.toggle).not.toHaveBeenCalled()
  })

  it('should close on close button or autoClose unless target is static', async () => {
    const mainElement = document.createElement('div')
    mainElement.dataset.window = 'window-123'
    const closeButton = document.createElement('button')
    closeButton.className = 'd1-window--close'
    const staticCloseButton = document.createElement('button')
    staticCloseButton.className = 'd1-window--close d1-window--static'
    mainElement.appendChild(closeButton)
    mainElement.appendChild(staticCloseButton)
    document.body.appendChild(mainElement)

    mockElement.getMain.mockReturnValue(mainElement)
    mockClasses.findMain.mockReturnValue(mainElement)
    mockOpen.item.value = true

    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    await verification.update(closeButton)
    expect(mockOpen.toggle).toHaveBeenCalledTimes(1)

    mockOpen.toggle.mockClear()
    await verification.update(staticCloseButton)
    expect(mockOpen.toggle).not.toHaveBeenCalled()

    // autoClose closes on normal child click
    mockProps.autoClose = true
    const normalChild = document.createElement('span')
    mainElement.appendChild(normalChild)
    await verification.update(normalChild)
    expect(mockOpen.toggle).toHaveBeenCalledTimes(1)
  })

  it('should guard against cyclic control/window graphs in isChildren without throwing', async () => {
    const cyclicWindow = document.createElement('div')
    cyclicWindow.dataset.window = 'other-window'
    const cyclicControl = document.createElement('button')
    cyclicWindow.appendChild(cyclicControl)
    document.body.appendChild(cyclicWindow)

    mockOpen.item.value = true
    mockClasses.findMain.mockReturnValue(cyclicWindow)
    mockClasses.findControlByElement.mockReturnValue(cyclicControl)

    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    await expect(verification.update(cyclicControl)).resolves.toBeUndefined()
    expect(mockOpen.toggle).toHaveBeenCalledTimes(1)
  })

  it('should close parent menu window after 40ms when child window closes', async () => {
    vi.useFakeTimers()
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0)
      return 1
    })

    const parentWindow = document.createElement('div')
    parentWindow.dataset.window = 'window-123'
    const childControl = document.createElement('button')
    parentWindow.appendChild(childControl)
    document.body.appendChild(parentWindow)

    const childWindow = document.createElement('div')
    childWindow.dataset.window = 'child-id'
    childWindow.dataset.status = 'close'
    targetElement.appendChild(childWindow)

    mockOpen.item.value = true
    mockElement.getMain.mockReturnValue(parentWindow)
    mockClasses.findMain.mockImplementation((element?: HTMLElement) => {
      if (element === childControl) {
        return parentWindow
      }
      if (element === targetElement || element === childWindow) {
        return childWindow
      }
      return undefined
    })
    mockClasses.findControlByElement.mockReturnValue(childControl)
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      getPropertyValue: () => '--MENU--'
    } as unknown as CSSStyleDeclaration)

    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    await verification.update(targetElement)
    expect(mockOpen.toggle).not.toHaveBeenCalled()

    vi.advanceTimersByTime(40)
    await Promise.resolve()

    expect(mockOpen.toggle).toHaveBeenCalledTimes(1)

    verification.onUnmounted()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('should never close an open embedded showcase window on verification update', async () => {
    mockProps.embedded = true
    mockOpen.item.value = false

    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    // Opening embedded window via control works when currently closed
    await verification.update(targetElement)
    expect(mockOpen.toggle).toHaveBeenCalledTimes(1)

    // Clicking control / child again while open must not close embedded showcase window
    mockOpen.toggle.mockClear()
    mockOpen.item.value = true
    await verification.update(targetElement)
    expect(mockOpen.toggle).not.toHaveBeenCalled()

    verification.onUnmounted()
  })

  it('should keep parent menu open when a deeper child closes below an open non-menu modal child', async () => {
    vi.useFakeTimers()
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0)
      return 1
    })

    const parentMenu = document.createElement('div')
    parentMenu.dataset.window = 'window-123'
    parentMenu.dataset.status = 'open'
    const middleControl = document.createElement('button')
    parentMenu.appendChild(middleControl)
    document.body.appendChild(parentMenu)

    const middleModal = document.createElement('div')
    middleModal.dataset.window = 'modal-l2'
    middleModal.dataset.status = 'open'
    const deepControl = document.createElement('button')
    middleModal.appendChild(deepControl)
    document.body.appendChild(middleModal)

    const deepModal = document.createElement('div')
    deepModal.dataset.window = 'modal-l3'
    deepModal.dataset.status = 'hide'
    document.body.appendChild(deepModal)

    mockOpen.item.value = true
    mockElement.getMain.mockReturnValue(parentMenu)
    mockClasses.findMain.mockImplementation((element?: HTMLElement) => {
      if (element === middleControl) {
        return parentMenu
      }
      if (element === deepControl) {
        return middleModal
      }
      if (element === deepModal) {
        return deepModal
      }
      return undefined
    })
    mockClasses.findControlByElement.mockImplementation((element?: HTMLElement) => {
      if (element === deepModal) {
        return deepControl
      }
      if (element === middleModal) {
        return middleControl
      }
      return undefined
    })
    vi.spyOn(window, 'getComputedStyle').mockImplementation((element: Element) => ({
      getPropertyValue: () => (element === parentMenu ? '--MENU--' : '--MODAL--')
    }) as unknown as CSSStyleDeclaration)

    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    await verification.update(deepModal)
    vi.advanceTimersByTime(40)
    await Promise.resolve()

    // Intermediate modal-l2 stays open, so parentMenu (window-123) must not close
    expect(mockOpen.toggle).not.toHaveBeenCalled()

    // Once intermediate modal-l2 also starts closing, closing propagates to parentMenu
    middleModal.dataset.status = 'hide'
    await verification.update(deepModal)
    vi.advanceTimersByTime(40)
    await Promise.resolve()

    expect(mockOpen.toggle).toHaveBeenCalledTimes(1)

    verification.onUnmounted()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('should use adaptive="menu" fallback for self without leaking menu type onto unstyled child modals', async () => {
    vi.useFakeTimers()
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0)
      return 1
    })

    const parentMenu = document.createElement('div')
    parentMenu.dataset.window = 'window-123'
    parentMenu.dataset.status = 'open'
    const middleControl = document.createElement('button')
    parentMenu.appendChild(middleControl)
    document.body.appendChild(parentMenu)

    const middleModal = document.createElement('div')
    middleModal.dataset.window = 'modal-l2'
    middleModal.dataset.status = 'open'
    const deepControl = document.createElement('button')
    middleModal.appendChild(deepControl)
    document.body.appendChild(middleModal)

    const deepModal = document.createElement('div')
    deepModal.dataset.window = 'modal-l3'
    deepModal.dataset.status = 'hide'
    document.body.appendChild(deepModal)

    mockProps.adaptive = 'menu'
    mockOpen.item.value = true
    mockElement.getMain.mockReturnValue(parentMenu)
    mockClasses.findMain.mockImplementation((element?: HTMLElement) => {
      if (element === middleControl) {
        return parentMenu
      }
      if (element === deepControl) {
        return middleModal
      }
      if (element === deepModal) {
        return deepModal
      }
      return undefined
    })
    mockClasses.findControlByElement.mockImplementation((element?: HTMLElement) => {
      if (element === deepModal) {
        return deepControl
      }
      if (element === middleModal) {
        return middleControl
      }
      return undefined
    })
    vi.spyOn(window, 'getComputedStyle').mockImplementation(() => ({
      getPropertyValue: () => ''
    }) as unknown as CSSStyleDeclaration)

    const verification = new WindowVerification(
      mockProps as WindowProps,
      () => mockClasses,
      () => mockElement,
      () => mockOpen,
      () => mockPersistent,
      () => mockStatic,
      isMountedRef
    )

    // Parent menu uses props.adaptive='menu', while unstyled middleModal must NOT inherit it
    await verification.update(deepModal)
    vi.advanceTimersByTime(40)
    await Promise.resolve()

    expect(mockOpen.toggle).not.toHaveBeenCalled()

    verification.onUnmounted()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })
})
