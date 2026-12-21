// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, ref, type EffectScope } from 'vue'
import { DesignLifecycleAbstract } from '@dxtmisha/functional'
import { ArrowTheme } from '../ArrowTheme'
import type { ArrowParent } from '../ArrowParent'

describe('ArrowTheme', () => {
  let ancestorElement: HTMLElement
  let parentElement: HTMLElement
  let elementParent: ReturnType<typeof ref<HTMLElement | undefined>>
  let mockParent: { elementParent: HTMLElement | undefined, update: ReturnType<typeof vi.fn> }
  let backgroundColor: string
  let nextFrameId: number
  let pendingFrames: Map<number, FrameRequestCallback>
  let mediaListeners: Set<() => void>
  let addListenerSpy: ReturnType<typeof vi.fn>
  let removeListenerSpy: ReturnType<typeof vi.fn>
  let scope: EffectScope

  const flushAnimationFrames = (time = 16): void => {
    const callbacks = Array.from(pendingFrames.values())
    pendingFrames.clear()

    for (const callback of callbacks) {
      callback(time)
    }
  }

  const flushMutations = async (): Promise<void> => {
    await Promise.resolve()
    await nextTick()
    flushAnimationFrames()
  }

  const createTheme = (): ArrowTheme => {
    return scope.run(() => new ArrowTheme(() => mockParent as unknown as ArrowParent))!
  }

  beforeEach(() => {
    scope = effectScope()
    backgroundColor = 'rgb(255, 255, 255)'
    nextFrameId = 0
    pendingFrames = new Map()
    mediaListeners = new Set()
    addListenerSpy = vi.fn((_type: string, listener: () => void) => {
      mediaListeners.add(listener)
    })
    removeListenerSpy = vi.fn((_type: string, listener: () => void) => {
      mediaListeners.delete(listener)
    })

    vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => {
      const id = ++nextFrameId
      pendingFrames.set(id, callback)
      return id
    }))
    vi.stubGlobal('cancelAnimationFrame', vi.fn((frameId: number) => {
      pendingFrames.delete(frameId)
    }))
    vi.stubGlobal('matchMedia', vi.fn(() => ({
      addEventListener: addListenerSpy,
      removeEventListener: removeListenerSpy
    })))

    ancestorElement = document.createElement('div')
    parentElement = document.createElement('div')
    ancestorElement.appendChild(parentElement)
    document.body.appendChild(ancestorElement)

    vi.spyOn(window, 'getComputedStyle').mockImplementation(() => ({
      backgroundColor,
      borderColor: 'rgb(0, 0, 0)',
      borderWidth: '2px',
      borderRadius: '8px'
    } as CSSStyleDeclaration))

    elementParent = ref<HTMLElement | undefined>(parentElement)
    mockParent = {
      get elementParent() {
        return elementParent.value
      },
      update: vi.fn()
    }
  })

  afterEach(() => {
    scope.stop()
    ancestorElement.remove()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('should extend DesignLifecycleAbstract and expose lifecycle hooks', () => {
    const theme = createTheme()

    expect(theme).toBeInstanceOf(DesignLifecycleAbstract)
    expectTypeOf(theme.onMounted).toBeFunction()
    expectTypeOf(theme.onUnmounted).toBeFunction()
  })

  it('should not observe anything before mount', async () => {
    createTheme()
    parentElement.classList.add('before-mount')

    await flushMutations()

    expect(mockParent.update).not.toHaveBeenCalled()
    expect(window.matchMedia).not.toHaveBeenCalled()
  })

  it('should refresh the parent when the colors change after a class change on the parent', async () => {
    const theme = createTheme()
    theme.onMounted()

    backgroundColor = 'rgb(30, 41, 59)'
    parentElement.classList.add('dark')
    await flushMutations()

    expect(mockParent.update).toHaveBeenCalledTimes(1)
  })

  it('should refresh the parent when the theme class changes on a distant ancestor', async () => {
    const theme = createTheme()
    theme.onMounted()

    backgroundColor = 'rgb(30, 41, 59)'
    ancestorElement.classList.add('d1-dark')
    await flushMutations()

    expect(mockParent.update).toHaveBeenCalledTimes(1)
  })

  it('should observe the root element and react to its style attribute', async () => {
    const theme = createTheme()
    theme.onMounted()

    backgroundColor = 'rgb(30, 41, 59)'
    document.documentElement.setAttribute('style', '--palette: dark')
    await flushMutations()
    document.documentElement.removeAttribute('style')

    expect(mockParent.update).toHaveBeenCalledTimes(1)
  })

  it('should not refresh the parent when attributes change but the colors stay the same', async () => {
    const theme = createTheme()
    theme.onMounted()

    parentElement.classList.add('unrelated')
    ancestorElement.style.setProperty('--custom', '1')
    await flushMutations()

    expect(mockParent.update).not.toHaveBeenCalled()
  })

  it('should refresh the parent only once when the same colors are seen again', async () => {
    const theme = createTheme()
    theme.onMounted()

    backgroundColor = 'rgb(30, 41, 59)'
    parentElement.classList.add('first')
    await flushMutations()
    parentElement.classList.add('second')
    await flushMutations()

    expect(mockParent.update).toHaveBeenCalledTimes(1)
  })

  it('should ignore attributes other than class and style', async () => {
    const theme = createTheme()
    theme.onMounted()

    backgroundColor = 'rgb(30, 41, 59)'
    parentElement.setAttribute('data-other', 'value')
    await flushMutations()

    expect(mockParent.update).not.toHaveBeenCalled()
  })

  it('should refresh the parent when the color scheme media query changes', async () => {
    const theme = createTheme()
    theme.onMounted()

    expect(window.matchMedia).toHaveBeenCalledWith('(prefers-color-scheme: dark)')
    expect(addListenerSpy).toHaveBeenCalledWith('change', expect.any(Function))

    backgroundColor = 'rgb(30, 41, 59)'
    mediaListeners.forEach(listener => listener())
    flushAnimationFrames()

    expect(mockParent.update).toHaveBeenCalledTimes(1)
  })

  it('should work without matchMedia support', async () => {
    vi.stubGlobal('matchMedia', undefined)

    const theme = createTheme()
    theme.onMounted()

    backgroundColor = 'rgb(30, 41, 59)'
    parentElement.classList.add('dark')
    await flushMutations()

    expect(mockParent.update).toHaveBeenCalledTimes(1)
  })

  it('should observe the new parent element when the parent changes', async () => {
    const theme = createTheme()
    theme.onMounted()

    const nextParent = document.createElement('div')
    const nextAncestor = document.createElement('div')
    nextAncestor.appendChild(nextParent)
    document.body.appendChild(nextAncestor)

    elementParent.value = nextParent
    await nextTick()

    backgroundColor = 'rgb(30, 41, 59)'
    nextAncestor.classList.add('d1-dark')
    await flushMutations()

    expect(mockParent.update).toHaveBeenCalledTimes(1)
    nextAncestor.remove()
  })

  it('should stop observing the old parent element when the parent changes', async () => {
    const theme = createTheme()
    theme.onMounted()

    const nextParent = document.createElement('div')
    document.body.appendChild(nextParent)
    elementParent.value = nextParent
    await nextTick()

    backgroundColor = 'rgb(30, 41, 59)'
    parentElement.classList.add('old')
    await flushMutations()

    expect(mockParent.update).not.toHaveBeenCalled()
    expect(removeListenerSpy).toHaveBeenCalledTimes(1)
    nextParent.remove()
  })

  it('should not start observers when there is no parent element', async () => {
    elementParent.value = undefined

    const theme = createTheme()
    theme.onMounted()

    expect(window.matchMedia).not.toHaveBeenCalled()

    parentElement.classList.add('dark')
    await flushMutations()

    expect(mockParent.update).not.toHaveBeenCalled()
  })

  it('should disconnect observers and remove listeners on unmount', async () => {
    const theme = createTheme()
    theme.onMounted()
    theme.onUnmounted()

    expect(removeListenerSpy).toHaveBeenCalledWith('change', expect.any(Function))
    expect(mediaListeners.size).toBe(0)

    backgroundColor = 'rgb(30, 41, 59)'
    parentElement.classList.add('dark')
    await flushMutations()

    expect(mockParent.update).not.toHaveBeenCalled()
  })

  it('should not refresh the parent when unmounted before the frame runs', async () => {
    const theme = createTheme()
    theme.onMounted()

    backgroundColor = 'rgb(30, 41, 59)'
    parentElement.classList.add('dark')
    await Promise.resolve()
    theme.stopAll()
    theme.onUnmounted()
    flushAnimationFrames()

    expect(mockParent.update).not.toHaveBeenCalled()
  })

  it('should restart cleanly when mounted twice without creating duplicate observers', async () => {
    const theme = createTheme()
    theme.onMounted()
    theme.onMounted()

    backgroundColor = 'rgb(30, 41, 59)'
    parentElement.classList.add('dark')
    await flushMutations()

    expect(mockParent.update).toHaveBeenCalledTimes(1)
    expect(mediaListeners.size).toBe(1)
  })

  it('should detect borderColor-only changes when data-arrow="border" hides the parent border', async () => {
    let borderColor = 'rgb(30, 41, 59)'
    parentElement.dataset.arrow = 'border'

    vi.spyOn(window, 'getComputedStyle').mockImplementation((target: Element) => {
      const targetElement = target as HTMLElement

      return {
        backgroundColor,
        borderColor: targetElement.dataset.arrow === 'border'
          ? 'rgba(0, 0, 0, 0)'
          : borderColor,
        borderWidth: '2px',
        borderRadius: '8px'
      } as CSSStyleDeclaration
    })

    const theme = createTheme()
    theme.onMounted()
    expect(parentElement.dataset.arrow).toBe('border')

    borderColor = 'rgb(226, 232, 240)'
    ancestorElement.classList.add('d1-dark')
    await flushMutations()

    expect(mockParent.update).toHaveBeenCalledTimes(1)
    expect(parentElement.dataset.arrow).toBe('border')
  })
})
