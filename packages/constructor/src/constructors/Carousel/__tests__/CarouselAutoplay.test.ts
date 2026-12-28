// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { CarouselAutoplay } from '../CarouselAutoplay'
import type { CarouselSelected } from '../CarouselSelected'
import type { CarouselProps } from '../props'
import type { CarouselEmits } from '../types'

describe('CarouselAutoplay', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).reverse().forEach(scope => scope.stop())
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  const createAutoplay = (customProps: Partial<CarouselProps> = {}, total: number = 3) => {
    const scope = effectScope()
    scopes.push(scope)
    const props = reactive<CarouselProps>({ ...customProps })
    const selectedIndex = ref(1)
    const next = vi.fn(() => {
      selectedIndex.value = selectedIndex.value >= total ? 1 : selectedIndex.value + 1
    })
    const previous = vi.fn(() => {
      selectedIndex.value = selectedIndex.value <= 1 ? total : selectedIndex.value - 1
    })
    const emits = vi.fn()

    let autoplay!: CarouselAutoplay
    scope.run(() => {
      autoplay = new CarouselAutoplay(
        props,
        () => ({
          get: () => selectedIndex.value,
          next,
          previous
        } as unknown as CarouselSelected),
        () => total,
        emits as unknown as ConstrEmit<CarouselEmits>
      )
    })

    return { autoplay, props, selectedIndex, next, previous, emits }
  }

  it('evaluates static is() across boolean, number, autoplayOnHover, and invalid values', () => {
    expect(CarouselAutoplay.is()).toBe(false)
    expect(CarouselAutoplay.is({ autoplay: false })).toBe(false)
    expect(CarouselAutoplay.is({ autoplay: 0 })).toBe(false)
    expect(CarouselAutoplay.is({ autoplay: -500 })).toBe(false)
    expect(CarouselAutoplay.is({ autoplay: Number.NaN })).toBe(false)
    expect(CarouselAutoplay.is({ autoplay: Number.POSITIVE_INFINITY })).toBe(false)
    expect(CarouselAutoplay.is({ autoplay: true })).toBe(true)
    expect(CarouselAutoplay.is({ autoplay: 1200 })).toBe(true)
    expect(CarouselAutoplay.is({ autoplayOnHover: true })).toBe(true)
  })

  it('advances using autoplayDelay when autoplay=true and supports reverse direction', () => {
    vi.useFakeTimers()
    const { autoplay, next, previous, props } = createAutoplay({
      autoplay: true,
      autoplayDelay: 1000,
      loop: true
    })

    autoplay.onMounted()
    expect(autoplay.isPlaying.value).toBe(true)

    vi.advanceTimersByTime(1000)
    expect(next).toHaveBeenCalledTimes(1)

    props.autoplayDirection = 'previous'
    vi.advanceTimersByTime(1000)
    expect(previous).toHaveBeenCalledTimes(1)

    autoplay.toggle()
    expect(autoplay.isPlaying.value).toBe(false)
    autoplay.toggle()
    expect(autoplay.isPlaying.value).toBe(true)

    autoplay.onUnmounted()
  })

  it('pauses on focusin, resumes on external focusout, and handles pauseOnInteraction', () => {
    vi.useFakeTimers()
    const { autoplay, next } = createAutoplay({
      autoplay: 800,
      pauseOnFocus: true,
      pauseOnInteraction: true,
      loop: true
    })

    autoplay.onMounted()
    autoplay.onFocusin()
    vi.advanceTimersByTime(2000)
    expect(next).not.toHaveBeenCalled()

    const container = document.createElement('div')
    const child = document.createElement('button')
    container.appendChild(child)

    // Focus staying within container keeps autoplay paused
    autoplay.onFocusout({ currentTarget: container, relatedTarget: child } as unknown as FocusEvent)
    vi.advanceTimersByTime(1000)
    expect(next).not.toHaveBeenCalled()

    // Focus leaving container resumes autoplay
    autoplay.onFocusout({ currentTarget: container, relatedTarget: null } as unknown as FocusEvent)
    vi.advanceTimersByTime(800)
    expect(next).toHaveBeenCalledTimes(1)

    autoplay.onInteraction()
    expect(autoplay.isPlaying.value).toBe(false)

    autoplay.onUnmounted()
  })

  it('respects prefers-reduced-motion on start and on tick', () => {
    vi.useFakeTimers()
    const matchMediaMock = vi.fn().mockReturnValue({ matches: true })
    vi.stubGlobal('matchMedia', matchMediaMock)

    const { autoplay, next } = createAutoplay({ autoplay: 500, loop: true })
    autoplay.onMounted()
    expect(autoplay.isPlaying.value).toBe(false)

    autoplay.play()
    expect(autoplay.isPlaying.value).toBe(false)
    vi.advanceTimersByTime(1000)
    expect(next).not.toHaveBeenCalled()

    autoplay.onUnmounted()
    vi.unstubAllGlobals()
  })

  it('pauses on document visibilitychange hidden and resumes when visible', () => {
    vi.useFakeTimers()
    const hiddenGetter = vi.spyOn(document, 'hidden', 'get')
    hiddenGetter.mockReturnValue(false)

    const { autoplay, next } = createAutoplay({ autoplay: 500, loop: true })
    autoplay.onMounted()

    hiddenGetter.mockReturnValue(true)
    document.dispatchEvent(new Event('visibilitychange'))
    vi.advanceTimersByTime(1500)
    expect(next).not.toHaveBeenCalled()

    hiddenGetter.mockReturnValue(false)
    document.dispatchEvent(new Event('visibilitychange'))
    vi.advanceTimersByTime(500)
    expect(next).toHaveBeenCalledTimes(1)

    autoplay.onUnmounted()
  })

  it('starts playback only while hovering when autoplayOnHover is enabled and stops on mouseleave', () => {
    vi.useFakeTimers()
    const { autoplay, next, emits } = createAutoplay({
      autoplayOnHover: true,
      autoplayDelay: 700,
      pauseOnHover: true,
      loop: true
    })

    autoplay.onMounted()
    expect(autoplay.isPlaying.value).toBe(false)
    vi.advanceTimersByTime(2000)
    expect(next).not.toHaveBeenCalled()

    autoplay.onMouseenter()
    expect(autoplay.isPlaying.value).toBe(true)
    expect(emits).toHaveBeenCalledWith('autoplayChange', true)

    vi.advanceTimersByTime(700)
    expect(next).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(700)
    expect(next).toHaveBeenCalledTimes(2)

    autoplay.onMouseleave()
    expect(autoplay.isPlaying.value).toBe(false)
    expect(emits).toHaveBeenCalledWith('autoplayChange', false)

    vi.advanceTimersByTime(2000)
    expect(next).toHaveBeenCalledTimes(2)

    autoplay.onUnmounted()
  })

  it('respects prefers-reduced-motion in autoplayOnHover mode', () => {
    vi.useFakeTimers()
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }))

    const { autoplay, next } = createAutoplay({
      autoplayOnHover: true,
      autoplayDelay: 500,
      loop: true
    })

    autoplay.onMounted()
    autoplay.onMouseenter()
    expect(autoplay.isPlaying.value).toBe(false)
    vi.advanceTimersByTime(1500)
    expect(next).not.toHaveBeenCalled()

    autoplay.onUnmounted()
    vi.unstubAllGlobals()
  })
})
