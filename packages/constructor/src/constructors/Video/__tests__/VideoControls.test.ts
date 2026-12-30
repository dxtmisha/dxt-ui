// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'

import { TextInclude } from '../../../classes/TextInclude'
import { VideoControls } from '../VideoControls'
import type { VideoEngine } from '../VideoEngine'
import type { VideoPropsBasic } from '../props'

const createMockEngine = () => {
  const isPlaying = ref(true)
  const muted = ref(false)
  const volume = ref(1)
  const loop = ref(false)
  const fullscreen = ref(false)
  const playbackRate = ref(1)

  const engine = {
    isPlaying,
    muted,
    volume,
    loop,
    fullscreen,
    playbackRate,
    hasCapability: vi.fn(() => true),
    toggle: vi.fn(async () => {}),
    stop: vi.fn(async () => {}),
    toggleMute: vi.fn(async () => {}),
    toggleLoop: vi.fn(async () => {}),
    toggleFullscreen: vi.fn(async () => {}),
    requestPictureInPicture: vi.fn(async () => {}),
    togglePictureInPicture: vi.fn(async () => {}),
    setPlaybackRate: vi.fn(async (rate: number) => {
      playbackRate.value = rate
    }),
    dismissPreviewAndPlay: vi.fn(async () => {}),
    reload: vi.fn(async () => {})
  } as unknown as VideoEngine

  return {
    engine,
    isPlaying
  }
}

afterEach(() => {
  vi.useRealTimers()
})

describe('VideoControls', () => {
  it('hides controls after idle delay while playing and keeps them visible when busy or disabled', () => {
    vi.useFakeTimers()
    const props = reactive<VideoPropsBasic>({
      autoHideControls: true,
      controlsHideDelay: 500
    })
    const { engine, isPlaying } = createMockEngine()
    const text = new TextInclude(props)
    const root = document.createElement('div')
    root.innerHTML = '<div data-video-interface="bottom"><button type="button"></button></div>'
    document.body.appendChild(root)
    const interfaceButton = root.querySelector('button') as HTMLButtonElement
    const element = ref<HTMLDivElement | undefined>(root)
    const controls = new VideoControls(props, () => engine, () => text, element)

    // Pointer enters / moves over stage (not interface) and stays still -> hides after delay
    controls.onPointerEnter({ pointerType: 'mouse', target: root } as unknown as PointerEvent)
    expect(controls.isControlsShown()).toBe(true)

    vi.advanceTimersByTime(499)
    expect(controls.isControlsShown()).toBe(true)
    vi.advanceTimersByTime(1)
    expect(controls.isControlsShown()).toBe(false)

    // Movement brings controls back and restarts timer
    controls.onPointerMove({ buttons: 0, pointerType: 'mouse', target: root } as unknown as PointerEvent)
    expect(controls.isControlsShown()).toBe(true)
    vi.advanceTimersByTime(500)
    expect(controls.isControlsShown()).toBe(false)

    // Pointer resting over interface keeps controls visible until leaving
    controls.onPointerMove({ buttons: 0, pointerType: 'mouse', target: interfaceButton } as unknown as PointerEvent)
    vi.advanceTimersByTime(1500)
    expect(controls.isControlsShown()).toBe(true)

    controls.onPointerMove({ buttons: 0, pointerType: 'mouse', target: root } as unknown as PointerEvent)
    vi.advanceTimersByTime(500)
    expect(controls.isControlsShown()).toBe(false)

    controls.onPointerMove({ buttons: 0, pointerType: 'mouse', target: interfaceButton } as unknown as PointerEvent)
    controls.onPointerLeave()
    vi.advanceTimersByTime(500)
    expect(controls.isControlsShown()).toBe(false)

    // Holding pointer down keeps controls visible until released
    controls.onPointerDown({ pointerType: 'mouse', target: root } as unknown as PointerEvent)
    vi.advanceTimersByTime(1000)
    expect(controls.isControlsShown()).toBe(true)
    controls.onPointerUp()
    vi.advanceTimersByTime(500)
    expect(controls.isControlsShown()).toBe(false)

    // Focus inside controls keeps controls visible until focusout
    controls.onFocusIn()
    vi.advanceTimersByTime(1000)
    expect(controls.isControlsShown()).toBe(true)
    controls.onFocusOut()
    vi.advanceTimersByTime(500)
    expect(controls.isControlsShown()).toBe(false)

    // Tab navigation keeps controls visible when an interface element is focused
    interfaceButton.focus()
    controls.onKeydownCapture({ key: 'Tab' } as KeyboardEvent)
    vi.advanceTimersByTime(1500)
    expect(controls.isControlsShown()).toBe(true)
    interfaceButton.blur()

    // Paused, autoHideControls=false, or delay=0 keep controls visible
    isPlaying.value = false
    expect(controls.isControlsShown()).toBe(true)
    isPlaying.value = true

    props.autoHideControls = false
    expect(controls.isControlsShown()).toBe(true)
    props.autoHideControls = true

    props.controlsHideDelay = 0
    controls.show()
    vi.advanceTimersByTime(5000)
    expect(controls.isControlsShown()).toBe(true)

    controls.stopAll()
    root.remove()
  })

  it('cycles playback rate presets and builds accessible button binds', async () => {
    const props = reactive<VideoPropsBasic>({
      playbackRates: [1, 1.5, 2],
      iconPlay: 'play_arrow',
      iconPause: 'pause',
      iconVolume: 'volume_up',
      iconMute: 'volume_off',
      iconFullscreen: 'fullscreen',
      iconFullscreenExit: 'fullscreen_exit',
      iconLoop: 'repeat',
      iconPictureInPicture: 'picture_in_picture_alt',
      iconStop: 'stop',
      iconRetry: 'refresh'
    })
    const { engine } = createMockEngine()
    const text = new TextInclude(props)
    const element = ref<HTMLDivElement | undefined>()
    const controls = new VideoControls(props, () => engine, () => text, element)

    expect(controls.playButtonBinds['aria-label']).toBe('Pause')
    expect(controls.playButtonBinds['aria-pressed']).toBe('true')
    expect(controls.muteButtonBinds['aria-label']).toBe('Mute')
    expect(controls.fullscreenButtonBinds['aria-label']).toBe('Fullscreen')

    await controls.cyclePlaybackRate()
    expect(engine.setPlaybackRate).toHaveBeenCalledWith(1.5)
    await controls.cyclePlaybackRate()
    expect(engine.setPlaybackRate).toHaveBeenCalledWith(2)
    await controls.cyclePlaybackRate()
    expect(engine.setPlaybackRate).toHaveBeenCalledWith(1)
  })
})
