// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ref } from 'vue'
import { WindowVerification } from '../WindowVerification'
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
    mockElement = {
      getMain: vi.fn().mockReturnValue(document.createElement('div')),
      getTypeBody: vi.fn((element: HTMLElement | undefined = mockElement.getMain()) => (
        element
          ? window.getComputedStyle(element).getPropertyValue('--sys-type-body').trim()
          : ''
      ))
    }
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

    // Blocked when body contains an open embedded child window ([data-status="open"] or "flash")
    const openChild = document.createElement('div')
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
})
