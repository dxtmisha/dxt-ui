// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'

import type { MotionScrollEvent } from '../basicTypes'
import { MotionScrollDesign } from '../MotionScrollDesign'
import type { MotionScrollExpose } from '../types'

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void

describe('MotionScroll integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined
  let observerCallback: ObserverCallback | undefined
  let disconnectSpy: ReturnType<typeof vi.fn<() => void>>
  let frameQueue: FrameRequestCallback[] = []

  beforeEach(() => {
    observerCallback = undefined
    disconnectSpy = vi.fn<() => void>()
    frameQueue = []
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      frameQueue.push(callback)
      return frameQueue.length
    })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())
    vi.stubGlobal('IntersectionObserver', class MockIntersectionObserver {
      constructor(callback: ObserverCallback) {
        observerCallback = callback
      }

      observe(): void {}
      unobserve(): void {}
      disconnect(): void {
        disconnectSpy()
      }
    })
  })

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
    vi.unstubAllGlobals()
  })

  it('should render sentinels, react to edge intersections, compensate scrollTop, and clean up', async () => {
    const page = ref(0)
    const events: MotionScrollEvent[] = []
    const exposeRef = ref<MotionScrollExpose>()

    const ScrollComponent = defineComponent({
      props: {
        modelPage: { type: Number, default: 0 },
        minPage: { type: Number, default: -2 },
        maxPage: { type: Number, default: 2 },
        preserveScroll: { type: Boolean, default: true }
      },
      emits: ['update:modelPage', 'update:page', 'reachTop', 'reachBottom', 'pageChange'],
      setup(props, { emit, expose }) {
        const design = new MotionScrollDesign('d.motionScroll', props, {
          emits: emit
        })
        expose(design.expose())

        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)

    app = createApp(defineComponent({
      setup() {
        return () => h(
          ScrollComponent,
          {
            'ref': exposeRef,
            'modelPage': page.value,
            'onUpdate:modelPage': (next: number) => {
              page.value = next
            },
            'onPageChange': (event: MotionScrollEvent) => {
              events.push(event)
            }
          },
          {
            default: ({ page: current }: { page: number }) => h('div', { 'data-motion-scroll-page': current }, `Page ${current}`)
          }
        )
      }
    }))
    app.mount(root)
    await nextTick()

    const container = root.querySelector<HTMLDivElement>('div')!
    const sentinelTop = root.querySelector<HTMLDivElement>('.d-motionScroll__sentinelTop')!
    const sentinelBottom = root.querySelector<HTMLDivElement>('.d-motionScroll__sentinelBottom')!

    expect(sentinelTop.getAttribute('aria-hidden')).toBe('true')
    expect(sentinelBottom.getAttribute('aria-hidden')).toBe('true')
    expect(observerCallback).toBeDefined()

    Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 400 })

    // Initial mount snapshot at scrollTop = 0 must not trigger a spurious shift
    observerCallback?.([
      { isIntersecting: true, target: sentinelTop } as unknown as IntersectionObserverEntry,
      { isIntersecting: false, target: sentinelBottom } as unknown as IntersectionObserverEntry
    ])
    await nextTick()

    expect(page.value).toBe(0)
    expect(events).toEqual([])

    container.scrollTop = 20

    observerCallback?.([{ isIntersecting: true, target: sentinelTop } as unknown as IntersectionObserverEntry])
    await nextTick()

    expect(page.value).toBe(-1)
    expect(events).toEqual([{ page: -1, previousPage: 0, direction: 'previous' }])

    // Simulate prepended content increasing scrollHeight before frame runs
    Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 650 })
    const queuedFrame = frameQueue.shift()
    queuedFrame?.(0)

    expect(container.scrollTop).toBe(270)

    observerCallback?.([{ isIntersecting: true, target: sentinelBottom } as unknown as IntersectionObserverEntry])
    await nextTick()

    expect(page.value).toBe(0)
    expect(events).toHaveLength(2)

    app.unmount()
    app = undefined
    expect(disconnectSpy).toHaveBeenCalled()
  })
})
