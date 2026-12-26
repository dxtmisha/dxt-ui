// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'

import { TextInclude } from '../../../classes/TextInclude'
import type { CarouselAutoplay } from '../CarouselAutoplay'
import { CarouselNavigation } from '../CarouselNavigation'
import type { CarouselSelected } from '../CarouselSelected'
import type { CarouselTrack } from '../CarouselTrack'
import type { CarouselProps } from '../props'

describe('CarouselNavigation', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createNavigation = (customProps: Partial<CarouselProps> = {}, maxIndexValue: number = 3) => {
    const props = reactive<CarouselProps>({
      iconArrowLeft: 'left',
      iconArrowRight: 'right',
      iconArrowUp: 'up',
      iconArrowDown: 'down',
      iconPlay: 'play',
      iconPause: 'pause',
      ...customProps
    })
    const maxIndex = ref(maxIndexValue)
    const selectedIndex = ref(1)
    const isPlaying = ref(false)
    const next = vi.fn()
    const previous = vi.fn()
    const toggle = vi.fn()
    const onInteraction = vi.fn()
    const text = new TextInclude(props)

    const navigation = new CarouselNavigation(
      props,
      'track-id-1',
      () => maxIndex.value,
      () => ({ isPlaying, toggle, onInteraction } as unknown as CarouselAutoplay),
      () => ({ get: () => selectedIndex.value, next, previous } as unknown as CarouselSelected),
      () => text,
      () => ({} as CarouselTrack)
    )

    return { navigation, props, maxIndex, selectedIndex, isPlaying, next, previous, toggle, onInteraction }
  }

  it('computes arrow visibility and disabled states across fit, disabled, and loop modes', () => {
    const { navigation, props, maxIndex, selectedIndex } = createNavigation({}, 3)

    expect(navigation.isShowArrows()).toBe(true)
    expect(navigation.isDisabledPrevious()).toBe(true)
    expect(navigation.isDisabledNext()).toBe(false)

    props.hideDisabledArrows = true
    expect(navigation.isShowPrevious()).toBe(false)
    expect(navigation.isShowNext()).toBe(true)

    selectedIndex.value = 3
    expect(navigation.isDisabledPrevious()).toBe(false)
    expect(navigation.isDisabledNext()).toBe(true)
    expect(navigation.isShowPrevious()).toBe(true)
    expect(navigation.isShowNext()).toBe(false)

    props.loop = true
    expect(navigation.isDisabledPrevious()).toBe(false)
    expect(navigation.isDisabledNext()).toBe(false)

    props.showArrows = false
    expect(navigation.isShowArrows()).toBe(false)

    props.showArrows = true
    maxIndex.value = 1
    expect(navigation.isShowArrows()).toBe(false)
    props.hideArrowsIfFit = false
    expect(navigation.isShowArrows()).toBe(true)
  })

  it('builds previous, next, and autoplay button bindings with ARIA controls and icons', () => {
    const { navigation, props, isPlaying, next, previous, toggle, onInteraction } = createNavigation({
      autoplay: true
    })

    const previousBinds = navigation.getPreviousBinds()
    expect(previousBinds.icon).toBe('left')
    expect(previousBinds['aria-controls']).toBe('track-id-1')
    expect(previousBinds.iconDir).toBe(true)

    const nextBinds = navigation.getNextBinds()
    expect(nextBinds.icon).toBe('right')
    expect(nextBinds['aria-controls']).toBe('track-id-1')

    ;(previousBinds.onClick as () => void)()
    ;(nextBinds.onClick as () => void)()
    expect(previous).toHaveBeenCalledTimes(1)
    expect(next).toHaveBeenCalledTimes(1)
    expect(onInteraction).toHaveBeenCalledTimes(2)

    props.vertical = true
    expect(navigation.getPreviousBinds().icon).toBe('up')
    expect(navigation.getPreviousBinds().iconDir).toBe(false)
    expect(navigation.getNextBinds().icon).toBe('down')

    expect(navigation.isShowAutoplay()).toBe(true)
    const autoplayPausedBinds = navigation.getAutoplayBinds()
    expect(autoplayPausedBinds.icon).toBe('play')
    expect(autoplayPausedBinds['aria-pressed']).toBe('false')
    expect(autoplayPausedBinds['aria-controls']).toBe('track-id-1')

    isPlaying.value = true
    const autoplayPlayingBinds = navigation.getAutoplayBinds()
    expect(autoplayPlayingBinds.icon).toBe('pause')
    expect(autoplayPlayingBinds['aria-pressed']).toBe('true')
    ;(autoplayPlayingBinds.onClick as () => void)()
    expect(toggle).toHaveBeenCalledTimes(1)

    props.showAutoplayControl = false
    expect(navigation.isShowAutoplay()).toBe(false)
  })
})
