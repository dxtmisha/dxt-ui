// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { type ConstrEmit, DesignName } from '@dxtmisha/functional'

import { Carousel } from '../Carousel'
import { CarouselAutoplay } from '../CarouselAutoplay'
import { CarouselDrag } from '../CarouselDrag'
import type { CarouselProps } from '../props'
import type { CarouselEmits } from '../types'

describe('Carousel (orchestrator unit)', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).reverse().forEach(scope => scope.stop())
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  const createInstance = (customProps: Partial<CarouselProps> = {}) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<CarouselProps>({
      list: [{ value: 'a' }, { value: 'b' }, { value: 'c' }],
      ...customProps
    })
    const element = ref<HTMLDivElement>()
    const emits = vi.fn()

    let instance!: Carousel
    scope.run(() => {
      instance = new Carousel(
        props,
        element,
        new DesignName('test.carousel'),
        undefined,
        undefined,
        emits as unknown as ConstrEmit<CarouselEmits>
      )
    })

    return { instance, props, element, emits, scope }
  }

  it('keeps optional helpers lazy until needed', () => {
    const { instance } = createInstance({ autoplay: false, drag: false, wheel: false })

    expect(instance.hasInstance('autoplay')).toBe(false)
    expect(instance.hasInstance('drag')).toBe(false)
    expect(instance.hasInstance('wheel')).toBe(false)
    expect(instance.hasInstance('carouselPagination')).toBe(false)
  })

  it('builds accessible region ARIA attributes and custom label overrides', () => {
    const { instance, props } = createInstance()

    expect(instance.aria.role).toBe('region')
    expect(instance.aria['aria-roledescription']).toBe('carousel')
    expect(instance.aria['aria-label']).toBe('Carousel')

    props.ariaLabel = 'Featured items'
    expect(instance.aria['aria-label']).toBe('Featured items')
  })

  it('navigates slides with clamping and loop wrap', () => {
    const { instance, props, emits } = createInstance({ selected: 1, loop: false })

    expect(instance.expose.getSelected()).toBe(1)
    instance.expose.previous()
    expect(instance.expose.getSelected()).toBe(1)

    instance.expose.next()
    expect(instance.expose.getSelected()).toBe(2)
    expect(emits).toHaveBeenCalledWith('change', 2, {
      selected: 2,
      previous: 1,
      total: 3,
      visible: 1
    })
    expect(emits).toHaveBeenCalledWith('update:selected', 2)
    expect(emits).toHaveBeenCalledWith('update:modelSelected', 2)

    instance.expose.last()
    expect(instance.expose.getSelected()).toBe(3)
    instance.expose.next()
    expect(instance.expose.getSelected()).toBe(3)

    props.loop = true
    instance.expose.next()
    expect(instance.expose.getSelected()).toBe(1)

    instance.expose.previous()
    expect(instance.expose.getSelected()).toBe(3)
  })

  it('handles autoplay timer play, pause, loop stop, and hover suspension', () => {
    vi.useFakeTimers()

    const { instance, props, emits } = createInstance({
      autoplay: 1000,
      loop: false
    })

    const autoplay = instance.i('autoplay')
    autoplay.onMounted()

    expect(autoplay.isPlaying.value).toBe(true)
    expect(emits).toHaveBeenCalledWith('autoplayChange', true)

    autoplay.onMouseenter()
    vi.advanceTimersByTime(1500)
    expect(instance.expose.getSelected()).toBe(1)

    autoplay.onMouseleave()
    vi.advanceTimersByTime(1000)
    expect(instance.expose.getSelected()).toBe(2)

    vi.advanceTimersByTime(1000)
    expect(instance.expose.getSelected()).toBe(3)

    // Without loop, autoplay stops at the end edge
    vi.advanceTimersByTime(1000)
    expect(autoplay.isPlaying.value).toBe(false)

    props.loop = true
    autoplay.play()
    vi.advanceTimersByTime(1000)
    expect(instance.expose.getSelected()).toBe(1)

    autoplay.onUnmounted()
    expect(autoplay.isPlaying.value).toBe(false)
  })

  it('validates CarouselAutoplay.is and CarouselDrag.is static predicates', () => {
    expect(CarouselAutoplay.is({})).toBe(false)
    expect(CarouselAutoplay.is({ autoplay: 0 })).toBe(false)
    expect(CarouselAutoplay.is({ autoplay: -100 })).toBe(false)
    expect(CarouselAutoplay.is({ autoplay: 300 })).toBe(true)
    expect(CarouselAutoplay.is({ autoplay: true })).toBe(true)

    expect(CarouselDrag.is({})).toBe(false)
    expect(CarouselDrag.is({ drag: true })).toBe(true)
  })

  it('supports keyboard navigation respecting horizontal, RTL, vertical, Home, and End', () => {
    const { instance, props } = createInstance({ selected: 1 })
    const track = document.createElement('div')
    instance.trackElement.value = track

    const binds = instance.binds
    const keydown = binds.onKeydown as (event: KeyboardEvent) => void

    const dispatch = (key: string) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true })
      keydown(event)
    }

    dispatch('ArrowRight')
    expect(instance.expose.getSelected()).toBe(2)
    dispatch('End')
    expect(instance.expose.getSelected()).toBe(3)
    dispatch('Home')
    expect(instance.expose.getSelected()).toBe(1)

    props.vertical = true
    dispatch('ArrowDown')
    expect(instance.expose.getSelected()).toBe(2)
    dispatch('ArrowUp')
    expect(instance.expose.getSelected()).toBe(1)

    props.vertical = false
    track.setAttribute('dir', 'rtl')
    dispatch('ArrowLeft')
    expect(instance.expose.getSelected()).toBe(2)
    dispatch('ArrowRight')
    expect(instance.expose.getSelected()).toBe(1)
  })

  it('updates navigation disabled states and hideArrowsIfFit behavior', () => {
    const { instance, props } = createInstance({ list: [{ value: 'only' }] })
    const navigation = instance.i('navigation')

    expect(navigation.isShowArrows()).toBe(false)
    props.hideArrowsIfFit = false
    expect(navigation.isShowArrows()).toBe(true)
    expect(navigation.isDisabledPrevious()).toBe(true)
    expect(navigation.isDisabledNext()).toBe(true)

    props.hideDisabledArrows = true
    expect(navigation.isShowPrevious()).toBe(false)
    expect(navigation.isShowNext()).toBe(false)
  })

  it('handles wheel helper only when wheel is true and horizontal', () => {
    const { instance, props } = createInstance({ wheel: false })
    expect(instance.trackBinds.onWheel).toBeUndefined()

    props.wheel = true
    expect(typeof instance.trackBinds.onWheel).toBe('function')

    props.vertical = true
    expect(instance.trackBinds.onWheel).toBeUndefined()
  })
})
