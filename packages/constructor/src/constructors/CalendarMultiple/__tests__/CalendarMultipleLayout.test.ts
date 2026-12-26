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

  beforeEach(() => {
    resizeCallback = undefined
    disconnectSpy = vi.fn<() => void>()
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
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('should respond to ResizeObserver width changes in auto mode and respect explicit overrides', () => {
    const scope = effectScope()
    const emits = vi.fn()
    const element = ref<HTMLDivElement | undefined>(document.createElement('div'))
    Object.defineProperty(element.value!, 'clientWidth', { configurable: true, value: 800 })

    const props = reactive<CalendarMultipleProps>({
      layout: 'auto',
      desktopBreakpoint: 640,
      ssrLayout: 'desktop'
    })

    const layout = scope.run(() => new CalendarMultipleLayout(props, element, emits))!
    layout.onMounted()

    expect(layout.resolvedLayout.value).toBe('desktop')

    resizeCallback?.([{ contentRect: { width: 420 } } as ResizeObserverEntry])
    expect(layout.resolvedLayout.value).toBe('mobile')
    expect(emits).toHaveBeenCalledWith('layoutChange', 'mobile')

    props.layout = 'desktop'
    expect(layout.resolvedLayout.value).toBe('desktop')

    layout.onUnmounted()
    expect(disconnectSpy).toHaveBeenCalled()
    scope.stop()
  })
})
