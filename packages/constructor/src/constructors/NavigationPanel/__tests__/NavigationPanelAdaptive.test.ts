// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, reactive } from 'vue'

import { NavigationPanelAdaptive } from '../NavigationPanelAdaptive'
import type { NavigationPanelProps } from '../props'

const instances: NavigationPanelAdaptive[] = []

/** Imitates the media query of the theme / Имитирует медиазапрос темы */
const mockScreen = (narrow: boolean) => {
  const screen = { narrow }

  vi.stubGlobal('getComputedStyle', () => ({ getPropertyValue: () => screen.narrow ? ' 1 ' : '' }))

  return {
    screen,
    resize: (value: boolean) => {
      screen.narrow = value
      window.dispatchEvent(new Event('resize'))
    }
  }
}

const mount = (values: NavigationPanelProps = {}, element: HTMLElement | undefined = document.createElement('nav')) => {
  const props = reactive<NavigationPanelProps>({ ...values }) as NavigationPanelProps
  const adaptive = new NavigationPanelAdaptive(props, () => element)

  instances.push(adaptive)
  adaptive.onMounted()

  return { adaptive, props }
}

describe('NavigationPanelAdaptive', () => {
  afterEach(() => {
    instances.splice(0).forEach((instance) => {
      instance.onUnmounted()
    })
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('stays full and ignores the choice without the adaptive property', () => {
    mockScreen(true)
    const { adaptive } = mount()

    adaptive.set(true)

    expect(adaptive.isCompact()).toBe(false)
    expect(adaptive.isInstant()).toBe(false)
    expect(adaptive.getViewsKey()).toBe('0')
  })

  it('stays full without the root element', () => {
    mockScreen(true)
    const props = reactive<NavigationPanelProps>({ adaptive: 'compactAlways' }) as NavigationPanelProps
    const adaptive = new NavigationPanelAdaptive(props, () => undefined)

    instances.push(adaptive)
    adaptive.onMounted()

    expect(adaptive.isCompact()).toBe(false)
  })

  it('applies the first view without animation for two frames', () => {
    vi.useFakeTimers()
    mockScreen(true)
    const { adaptive } = mount({ adaptive: 'compactAlways' })

    expect(adaptive.isCompact()).toBe(true)
    expect(adaptive.isInstant()).toBe(true)
    expect(adaptive.getViewsKey()).toBe('1')

    vi.advanceTimersToNextFrame()
    expect(adaptive.isInstant()).toBe(true)

    vi.advanceTimersToNextFrame()
    expect(adaptive.isInstant()).toBe(false)
  })

  it('keeps the choice until the requirement of the screen changes', () => {
    const { resize } = mockScreen(true)
    const { adaptive } = mount({ adaptive: 'compactAlways' })

    adaptive.set(false)
    resize(true)
    expect(adaptive.isCompact()).toBe(false)

    resize(false)
    expect(adaptive.isCompact()).toBe(false)

    resize(true)
    expect(adaptive.isCompact()).toBe(true)
  })

  it('follows the compact properties changed by the parent', async () => {
    mockScreen(true)
    const { adaptive, props } = mount({ adaptive: 'compactAlways', compact: true })

    props.compact = false
    await nextTick()

    expect(adaptive.isCompact()).toBe(false)

    props.modelCompact = true
    await nextTick()

    expect(adaptive.isCompact()).toBe(true)
  })

  it('listens to the window only while the panel is adaptive', async () => {
    const { resize, screen } = mockScreen(false)
    const { adaptive, props } = mount({ adaptive: 'compactAlways' })

    props.adaptive = undefined
    await nextTick()
    resize(true)

    expect(adaptive.isCompact()).toBe(false)

    screen.narrow = false
    props.adaptive = 'compactAlways'
    await nextTick()
    resize(true)

    expect(adaptive.isCompact()).toBe(true)
  })

  it('stops listening and cancels the frame on unmount', () => {
    vi.useFakeTimers()
    const { resize, screen } = mockScreen(true)
    const { adaptive } = mount({ adaptive: 'compactAlways' })

    adaptive.onUnmounted()
    vi.advanceTimersByTime(100)

    expect(adaptive.isInstant()).toBe(true)

    screen.narrow = true
    resize(false)

    expect(adaptive.isCompact()).toBe(true)
  })
})
