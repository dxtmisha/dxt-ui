// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { WindowFlash } from '../WindowFlash'
import type { WindowProps } from '../props'

describe('WindowFlash', () => {
  let mockProps: Partial<WindowProps>
  let mockClasses: any

  beforeEach(() => {
    mockProps = {
      flash: false
    }
    mockClasses = {
      getId: vi.fn().mockReturnValue('window-123'),
      getClassStatus: vi.fn().mockReturnValue('d1-window[data-status="hide"]'),
      list: {
        control: 'd1-window__control'
      }
    }
  })

  afterEach(() => {
    WindowFlash.resetSwitch()
    document.body.innerHTML = ''
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('should return is() based on props.flash', () => {
    const windowFlash = new WindowFlash(mockProps as WindowProps, () => mockClasses)
    expect(windowFlash.is()).toBe(false)

    mockProps.flash = true
    expect(windowFlash.is()).toBe(true)
  })

  it('should return isOpen() true only for flash prop or another window control, and false for own control', () => {
    const windowFlash = new WindowFlash(mockProps as WindowProps, () => mockClasses)
    expect(windowFlash.isControl()).toBe(false)
    expect(windowFlash.isOpen()).toBe(false)

    // Own control (class contains this window id) -> animate close (false)
    const ownControl = document.createElement('button')
    ownControl.className = 'd1-window__control window-123'
    document.body.appendChild(ownControl)

    windowFlash.setControl(ownControl)
    expect(windowFlash.isControl()).toBe(false)
    expect(windowFlash.isOpen()).toBe(false)

    // Own control via dataset.window -> also animate close (false)
    const ownDatasetControl = document.createElement('button')
    ownDatasetControl.className = 'd1-window__control'
    ownDatasetControl.dataset.window = 'window-123'
    document.body.appendChild(ownDatasetControl)

    windowFlash.setControl(ownDatasetControl)
    expect(windowFlash.isControl()).toBe(false)
    expect(windowFlash.isOpen()).toBe(false)

    // Another window's control -> instant close (true)
    const otherControl = document.createElement('button')
    otherControl.className = 'd1-window__control window-456'
    document.body.appendChild(otherControl)

    windowFlash.setControl(otherControl)
    expect(windowFlash.isControl()).toBe(true)
    expect(windowFlash.isOpen()).toBe(true)

    // Reset clears control flag so subsequent Escape/toClose animates normally
    windowFlash.setControl()
    expect(windowFlash.isControl()).toBe(false)
    expect(windowFlash.isOpen()).toBe(false)
  })

  it('should return isClose() true for flash prop, hide status, or shortly after switching from another window control', () => {
    vi.useFakeTimers()
    const windowFlashA = new WindowFlash(mockProps as WindowProps, () => mockClasses)
    const windowFlashB = new WindowFlash(mockProps as WindowProps, () => ({
      ...mockClasses,
      getId: vi.fn().mockReturnValue('window-456')
    }))

    expect(windowFlashB.isClose()).toBe(false)

    // Clicking window B's control while window A is open records switch timestamp
    const otherControl = document.createElement('button')
    otherControl.className = 'd1-window__control window-456'
    document.body.appendChild(otherControl)

    windowFlashA.setControl(otherControl)
    expect(windowFlashA.isOpen()).toBe(true)
    expect(windowFlashB.isClose()).toBe(true)

    // After switch window expires, normal opening animation resumes
    vi.advanceTimersByTime(250)
    expect(windowFlashB.isClose()).toBe(false)

    // Hidden status element in body also disables opening animation
    const hiddenElement = document.createElement('div')
    hiddenElement.className = 'd1-window'
    hiddenElement.dataset.status = 'hide'
    document.body.appendChild(hiddenElement)

    expect(windowFlashB.isClose()).toBe(true)
  })
})
