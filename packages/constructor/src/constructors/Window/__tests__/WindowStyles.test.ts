// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { nextTick, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { WindowStyles } from '../WindowStyles'

describe('WindowStyles', () => {
  let mockElement: any
  let mockCoordinates: any
  let mockPosition: any
  let mockOrigin: any
  let mainElement: HTMLDivElement
  let parentElement: HTMLDivElement
  let elementRef: any

  beforeEach(() => {
    mainElement = document.createElement('div')
    parentElement = document.createElement('div')
    parentElement.dataset.windowTeleport = 'window-123'
    parentElement.appendChild(mainElement)

    elementRef = ref(mainElement)

    mockElement = {
      element: elementRef,
      getElement: vi.fn().mockReturnValue(elementRef),
      getMain: vi.fn().mockReturnValue(mainElement)
    }
    mockCoordinates = {
      getControlWidth: vi.fn().mockReturnValue(120),
      getControlHeight: vi.fn().mockReturnValue(50),
      getLocation: vi.fn().mockReturnValue('15px')
    }
    mockPosition = {
      getStyleX: vi.fn().mockReturnValue('30px'),
      getStyleY: vi.fn().mockReturnValue('40px')
    }
    mockOrigin = {
      getStyleX: vi.fn().mockReturnValue('50px'),
      getStyleY: vi.fn().mockReturnValue('60px')
    }
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should set style properties on update()', () => {
    const styles = new WindowStyles(
      new DesignName('d1.window'),
      () => mockCoordinates,
      () => mockElement,
      () => mockOrigin,
      () => mockPosition
    )
    styles.update()

    expect(mainElement.style.getPropertyValue('--d1-window-sys-inset-x')).toBe('30px')
    expect(mainElement.style.getPropertyValue('--d1-window-sys-inset-y')).toBe('40px')
    expect(mainElement.style.getPropertyValue('--d1-window-origin-x')).toBe('50px')
    expect(mainElement.style.getPropertyValue('--d1-window-origin-y')).toBe('60px')
    expect(mainElement.style.getPropertyValue('--d1-window-sys-control-width')).toBe('120px')
    expect(mainElement.style.getPropertyValue('--d1-window-sys-control-height')).toBe('50px')
    expect(mainElement.style.getPropertyValue('--d1-window-sys-location')).toBe('15px')
  })

  it('should update window type datasets', () => {
    const styles = new WindowStyles(
      new DesignName('d1.window'),
      () => mockCoordinates,
      () => mockElement,
      () => mockOrigin,
      () => mockPosition
    )

    // Initial state setup to trigger update
    mainElement.dataset.windowMenu = 'modal'

    styles.updateType(true) // isMenu = true

    expect(mainElement.dataset.windowMenu).toBe('menu')
    expect(parentElement.dataset.windowMenu).toBe('menu')

    styles.updateType(false) // isMenu = false

    expect(mainElement.dataset.windowMenu).toBe('modal')
    expect(parentElement.dataset.windowMenu).toBe('modal')
  })

  it('should react to element ref changes after onMounted and stop watching on stopAll()', async () => {
    const styles = new WindowStyles(
      new DesignName('d1.window'),
      () => mockCoordinates,
      () => mockElement,
      () => mockOrigin,
      () => mockPosition
    )

    styles.onMounted()
    expect(mainElement.style.getPropertyValue('--d1-window-sys-inset-x')).toBe('30px')

    const nextElement = document.createElement('div')
    mockElement.getMain.mockReturnValue(nextElement)
    elementRef.value = nextElement
    await nextTick()

    expect(nextElement.style.getPropertyValue('--d1-window-sys-inset-x')).toBe('30px')

    styles.stopAll()
    const thirdElement = document.createElement('div')
    mockElement.getMain.mockReturnValue(thirdElement)
    elementRef.value = thirdElement
    await nextTick()

    expect(thirdElement.style.getPropertyValue('--d1-window-sys-inset-x')).toBe('')
  })

  it('should mark a window that is not a menu as modal from the start', () => {
    const main = document.createElement('div')
    const windowStyles = new WindowStyles(
      {} as any,
      () => ({}) as any,
      () => ({ getMain: () => main }) as any,
      () => ({}) as any,
      () => ({}) as any
    )
    windowStyles.updateType(false)

    expect(main.dataset.windowMenu).toBe('modal')
  })
})
