// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'

import { CalendarMultipleLayout } from '../CalendarMultipleLayout'
import type { CalendarMultipleProps } from '../props'

type ResizeObserverCallbackMock = (entries: ResizeObserverEntry[]) => void

describe('CalendarMultipleLayout', () => {
  let resizeCallback: ResizeObserverCallbackMock | undefined
  let disconnectSpy: ReturnType<typeof vi.fn<() => void>>
  let layoutToken = ''

  beforeEach(() => {
    resizeCallback = undefined
    disconnectSpy = vi.fn<() => void>()
    layoutToken = ''
    vi.stubGlobal('ResizeObserver', class MockResizeObserver {
      constructor(callback: ResizeObserverCallbackMock) {
        resizeCallback = callback
      }

      observe(): void {}
      unobserve(): void {}
      disconnect(): void {
        disconnectSpy()
      }
    })
    vi.spyOn(window, 'getComputedStyle').mockImplementation((() => ({
      getPropertyValue: (property: string) => property === '--sys-calendar-layout' ? layoutToken : ''
    })) as unknown as typeof window.getComputedStyle)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('should read --sys-calendar-layout from computed styles on resize and respect explicit adaptive overrides', () => {
    const scope = effectScope()
    const emits = vi.fn()
    const element = ref<HTMLDivElement | undefined>(document.createElement('div'))

    const props = reactive<CalendarMultipleProps>({
      ssrLayout: 'desktop'
    })

    const layout = scope.run(() => new CalendarMultipleLayout(props, element, emits))!
    layout.onMounted()

    expect(layout.resolvedLayout).toBe('desktop')

    layoutToken = `'--MOBILE--'`
    resizeCallback?.([] as ResizeObserverEntry[])
    expect(layout.resolvedLayout).toBe('mobile')
    expect(emits).toHaveBeenCalledWith('layoutChange', 'mobile')

    props.adaptive = 'desktop'
    expect(layout.resolvedLayout).toBe('desktop')

    props.adaptive = 'mobileAlways'
    expect(layout.resolvedLayout).toBe('mobile')

    layout.onUnmounted()
    expect(disconnectSpy).toHaveBeenCalled()
    scope.stop()
  })
})
