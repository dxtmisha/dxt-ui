// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import { MotionTransformEvent } from '../MotionTransformEvent'

import type { MotionTransformElement } from '../MotionTransformElement'
import type { MotionTransformState } from '../MotionTransformState'

describe('MotionTransformEvent', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should handle click, keydown (with IME guard), transitionend, and document auto-close', async () => {
    const scope = effectScope()
    const mainElement = document.createElement('div')
    const childElement = document.createElement('span')
    mainElement.appendChild(childElement)
    document.body.appendChild(mainElement)

    const stateMock = {
      open: ref(false),
      teleport: ref(false),
      set: vi.fn(),
      toggle: vi.fn(),
      reset: vi.fn()
    } as unknown as MotionTransformState

    const elementMock = {
      getElement: () => mainElement,
      isClick: vi.fn().mockReturnValue(true),
      isClickGlobal: vi.fn().mockReturnValue(true),
      isClose: vi.fn().mockReturnValue(false),
      isOutside: vi.fn().mockReturnValue(true),
      isIgnore: vi.fn().mockReturnValue(true)
    } as unknown as MotionTransformElement

    const emits = vi.fn()

    const eventHandler = scope.run(() => new MotionTransformEvent(
      { clickOpen: true, autoClose: true },
      () => elementMock,
      () => stateMock,
      emits
    ))!

    eventHandler.onMounted()

    // Click when clickOpen is true
    const clickEvent = new MouseEvent('click', { bubbles: true })
    Object.defineProperty(clickEvent, 'target', { value: childElement })
    eventHandler.onClick(clickEvent)
    expect(emits).toHaveBeenCalledWith('transform', clickEvent, { type: 'head', open: true })
    expect(emits).toHaveBeenCalledWith('transformLite', { type: 'head', open: true })
    expect(stateMock.toggle).toHaveBeenCalledTimes(1)

    // Keydown Enter ignored during IME composition
    const composingKeyEvent = new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter' })
    Object.defineProperty(composingKeyEvent, 'isComposing', { value: true })
    Object.defineProperty(composingKeyEvent, 'target', { value: childElement })
    eventHandler.onKeydown(composingKeyEvent)
    expect(stateMock.toggle).toHaveBeenCalledTimes(1)

    // Regular Enter toggles state
    const enterKeyEvent = new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter' })
    Object.defineProperty(enterKeyEvent, 'target', { value: childElement })
    eventHandler.onKeydown(enterKeyEvent)
    expect(stateMock.toggle).toHaveBeenCalledTimes(2)

    // Transitionend only resets when target is main element and propertyName is height
    eventHandler.onTransitionend({ target: childElement, propertyName: 'height' } as unknown as TransitionEvent)
    eventHandler.onTransitionend({ target: mainElement, propertyName: 'opacity' } as unknown as TransitionEvent)
    expect(stateMock.reset).not.toHaveBeenCalled()

    eventHandler.onTransitionend({ target: mainElement, propertyName: 'height' } as unknown as TransitionEvent)
    expect(stateMock.reset).toHaveBeenCalledTimes(1)

    // Document outside click closes when open becomes true
    stateMock.open.value = true
    await nextTick()

    const outsideElement = document.createElement('button')
    document.body.appendChild(outsideElement)
    outsideElement.click()
    expect(stateMock.set).toHaveBeenCalledWith(false)

    // Unmount stops listener and avoids memory leak
    vi.mocked(stateMock.set).mockClear()
    eventHandler.onUnmounted()
    outsideElement.click()
    expect(stateMock.set).not.toHaveBeenCalled()

    mainElement.remove()
    outsideElement.remove()
    scope.stop()
  })

  it('should ignore click and keydown when clickOpen is false', () => {
    const stateMock = {
      open: ref(false),
      teleport: ref(false),
      toggle: vi.fn()
    } as unknown as MotionTransformState

    const elementMock = {
      isClick: vi.fn().mockReturnValue(true)
    } as unknown as MotionTransformElement

    const eventHandler = new MotionTransformEvent(
      { clickOpen: false },
      () => elementMock,
      () => stateMock
    )

    const clickEvent = new MouseEvent('click')
    Object.defineProperty(clickEvent, 'target', { value: document.createElement('div') })
    eventHandler.onClick(clickEvent)

    const enterEvent = new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter' })
    Object.defineProperty(enterEvent, 'target', { value: document.createElement('div') })
    eventHandler.onKeydown(enterEvent)

    expect(stateMock.toggle).not.toHaveBeenCalled()
  })

  it('should ignore non-Element targets on click and keydown without throwing', () => {
    const stateMock = {
      open: ref(false),
      teleport: ref(false),
      toggle: vi.fn()
    } as unknown as MotionTransformState

    const elementMock = {
      isClick: vi.fn().mockReturnValue(true)
    } as unknown as MotionTransformElement

    const eventHandler = new MotionTransformEvent(
      { clickOpen: true },
      () => elementMock,
      () => stateMock
    )

    const textNode = document.createTextNode('label')
    const clickEvent = new MouseEvent('click')
    Object.defineProperty(clickEvent, 'target', { value: textNode })
    expect(() => eventHandler.onClick(clickEvent)).not.toThrow()

    const enterEvent = new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter' })
    Object.defineProperty(enterEvent, 'target', { value: null })
    expect(() => eventHandler.onKeydown(enterEvent)).not.toThrow()

    expect(stateMock.toggle).not.toHaveBeenCalled()
    expect(elementMock.isClick).not.toHaveBeenCalled()
  })

  it('should stop open watcher on unmount so subsequent open changes do not re-register listeners', async () => {
    const mainElement = document.createElement('div')
    document.body.appendChild(mainElement)

    const stateMock = {
      open: ref(false),
      teleport: ref(false),
      set: vi.fn(),
      toggle: vi.fn(),
      reset: vi.fn()
    } as unknown as MotionTransformState

    const elementMock = {
      getElement: () => mainElement,
      isClick: vi.fn().mockReturnValue(true),
      isClickGlobal: vi.fn().mockReturnValue(true),
      isClose: vi.fn().mockReturnValue(false),
      isOutside: vi.fn().mockReturnValue(true),
      isIgnore: vi.fn().mockReturnValue(true)
    } as unknown as MotionTransformElement

    const eventHandler = new MotionTransformEvent(
      { clickOpen: true, autoClose: true },
      () => elementMock,
      () => stateMock
    )

    eventHandler.onMounted()
    eventHandler.onUnmounted()

    stateMock.open.value = true
    await nextTick()

    const outsideElement = document.createElement('button')
    document.body.appendChild(outsideElement)
    outsideElement.click()

    expect(stateMock.set).not.toHaveBeenCalled()

    mainElement.remove()
    outsideElement.remove()
  })

  it('should register document.body click listener lazily, pause via stop(), and restart on reopen', async () => {
    const addListenerSpy = vi.spyOn(document.body, 'addEventListener')
    const removeListenerSpy = vi.spyOn(document.body, 'removeEventListener')
    const mainElement = document.createElement('div')
    const outsideElement = document.createElement('button')
    document.body.append(mainElement, outsideElement)

    const stateMock = {
      open: ref(false),
      teleport: ref(false),
      set: vi.fn(),
      toggle: vi.fn(),
      reset: vi.fn()
    } as unknown as MotionTransformState

    const elementMock = {
      getElement: () => mainElement,
      isClick: vi.fn().mockReturnValue(true),
      isClickGlobal: vi.fn().mockReturnValue(true),
      isClose: vi.fn().mockReturnValue(false),
      isOutside: vi.fn().mockReturnValue(true),
      isIgnore: vi.fn().mockReturnValue(true)
    } as unknown as MotionTransformElement

    const eventHandler = new MotionTransformEvent(
      { clickOpen: true, autoClose: true },
      () => elementMock,
      () => stateMock
    )

    eventHandler.onMounted()
    expect(addListenerSpy).not.toHaveBeenCalled()

    stateMock.open.value = true
    await nextTick()
    expect(addListenerSpy).toHaveBeenCalledTimes(1)

    eventHandler.stop()
    expect(removeListenerSpy).toHaveBeenCalledTimes(1)
    outsideElement.click()
    expect(stateMock.set).not.toHaveBeenCalled()

    stateMock.open.value = false
    await nextTick()
    stateMock.open.value = true
    await nextTick()
    outsideElement.click()
    expect(stateMock.set).toHaveBeenCalledWith(false)

    eventHandler.stopAll()
    mainElement.remove()
    outsideElement.remove()
  })

  it('should start document.body click listener immediately on mount when state.open is already true', () => {
    const mainElement = document.createElement('div')
    const outsideElement = document.createElement('button')
    document.body.append(mainElement, outsideElement)

    const stateMock = {
      open: ref(true),
      teleport: ref(false),
      set: vi.fn(),
      toggle: vi.fn(),
      reset: vi.fn()
    } as unknown as MotionTransformState

    const elementMock = {
      getElement: () => mainElement,
      isClick: vi.fn().mockReturnValue(true),
      isClickGlobal: vi.fn().mockReturnValue(true),
      isClose: vi.fn().mockReturnValue(false),
      isOutside: vi.fn().mockReturnValue(true),
      isIgnore: vi.fn().mockReturnValue(true)
    } as unknown as MotionTransformElement

    const eventHandler = new MotionTransformEvent(
      { clickOpen: true, autoClose: true },
      () => elementMock,
      () => stateMock
    )

    eventHandler.onMounted()
    outsideElement.click()
    expect(stateMock.set).toHaveBeenCalledWith(false)

    eventHandler.onUnmounted()
    mainElement.remove()
    outsideElement.remove()
  })

  it('should support Space keydown, close triggers when autoClose is false, and ignore global-none clicks', () => {
    const mainElement = document.createElement('div')
    const trigger = document.createElement('button')
    const outsideElement = document.createElement('button')
    document.body.append(mainElement, trigger, outsideElement)

    const stateMock = {
      open: ref(true),
      teleport: ref(false),
      set: vi.fn(),
      toggle: vi.fn(),
      reset: vi.fn()
    } as unknown as MotionTransformState

    const elementMock = {
      getElement: () => mainElement,
      isClick: vi.fn().mockReturnValue(true),
      isClickGlobal: vi.fn().mockReturnValue(true),
      isClose: vi.fn().mockReturnValue(false),
      isOutside: vi.fn().mockReturnValue(true),
      isIgnore: vi.fn().mockReturnValue(true)
    } as unknown as MotionTransformElement

    const emits = vi.fn()
    const eventHandler = new MotionTransformEvent(
      { clickOpen: true, autoClose: false },
      () => elementMock,
      () => stateMock,
      emits
    )

    eventHandler.onMounted()

    // Space key triggers toggle on head
    const spaceEvent = new KeyboardEvent('keydown', { key: ' ', code: 'Space', cancelable: true })
    Object.defineProperty(spaceEvent, 'target', { value: mainElement })
    eventHandler.onKeydown(spaceEvent)
    expect(spaceEvent.defaultPrevented).toBe(true)
    expect(stateMock.toggle).toHaveBeenCalledTimes(1)

    // Outside click does NOT close when autoClose is false
    outsideElement.click()
    expect(stateMock.set).not.toHaveBeenCalled()

    // Close trigger still closes even when autoClose is false
    vi.mocked(elementMock.isClose).mockReturnValue(true)
    trigger.click()
    expect(stateMock.set).toHaveBeenCalledWith(false)
    expect(emits).toHaveBeenCalledWith('transformLite', { type: 'body', open: false })

    // Global-none click blocks closing
    vi.mocked(stateMock.set).mockClear()
    vi.mocked(elementMock.isClickGlobal).mockReturnValue(false)
    trigger.click()
    expect(stateMock.set).not.toHaveBeenCalled()

    eventHandler.onUnmounted()
    mainElement.remove()
    trigger.remove()
    outsideElement.remove()
  })

  it('should keep a teleported window open on a click outside its DOM', () => {
    const stateMock = {
      open: ref(true),
      teleport: ref(true),
      set: vi.fn()
    } as unknown as MotionTransformState
    const elementMock = {
      isClickGlobal: vi.fn().mockReturnValue(true),
      isClose: vi.fn().mockReturnValue(false),
      isOutside: vi.fn().mockReturnValue(true),
      isIgnore: vi.fn().mockReturnValue(true)
    } as unknown as MotionTransformElement
    const eventHandler = new MotionTransformEvent(
      { autoClose: true },
      () => elementMock,
      () => stateMock
    )

    eventHandler.onMounted()
    document.body.click()

    expect(stateMock.set).not.toHaveBeenCalled()

    eventHandler.onUnmounted()
  })
})
