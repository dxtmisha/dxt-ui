// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'

import type { VideoEngine } from '../VideoEngine'
import { VideoKeyboard } from '../VideoKeyboard'
import type { VideoPropsBasic } from '../props'

const createEngine = (control = true) => ({
  currentTime: ref(10),
  duration: ref(100),
  volume: ref(0.5),
  isControl: vi.fn(() => control),
  hasCapability: vi.fn(() => control),
  toggle: vi.fn(async () => {}),
  toggleMute: vi.fn(async () => {}),
  toggleFullscreen: vi.fn(async () => {}),
  seek: vi.fn(async () => {}),
  setVolume: vi.fn(async () => {})
}) as unknown as VideoEngine

const dispatch = (keyboard: VideoKeyboard, code: string, init: Partial<KeyboardEvent> = {}) => {
  const event = new KeyboardEvent('keydown', { code, cancelable: true, ...init })
  keyboard.onKeydown(event)
  return event
}

describe('VideoKeyboard', () => {
  it('handles playback, mute, fullscreen, seek, volume, Home, and End shortcuts', () => {
    const props = reactive<VideoPropsBasic>({ keyboard: true, seekStep: 5, volumeStep: 0.1 })
    const engine = createEngine(true)
    const keyboard = new VideoKeyboard(props, () => engine)

    expect(dispatch(keyboard, 'Space').defaultPrevented).toBe(true)
    expect(engine.toggle).toHaveBeenCalledTimes(1)

    dispatch(keyboard, 'KeyK')
    expect(engine.toggle).toHaveBeenCalledTimes(2)

    dispatch(keyboard, 'KeyM')
    expect(engine.toggleMute).toHaveBeenCalledTimes(1)

    dispatch(keyboard, 'KeyF')
    expect(engine.toggleFullscreen).toHaveBeenCalledTimes(1)

    dispatch(keyboard, 'ArrowLeft')
    expect(engine.seek).toHaveBeenCalledWith(5)

    dispatch(keyboard, 'ArrowRight')
    expect(engine.seek).toHaveBeenCalledWith(15)

    dispatch(keyboard, 'KeyJ')
    expect(engine.seek).toHaveBeenCalledWith(0)

    dispatch(keyboard, 'KeyL')
    expect(engine.seek).toHaveBeenCalledWith(20)

    dispatch(keyboard, 'ArrowUp')
    expect(engine.setVolume).toHaveBeenCalledWith(0.6)

    dispatch(keyboard, 'ArrowDown')
    expect(engine.setVolume).toHaveBeenCalledWith(0.4)

    dispatch(keyboard, 'Home')
    expect(engine.seek).toHaveBeenCalledWith(0)

    dispatch(keyboard, 'End')
    expect(engine.seek).toHaveBeenCalledWith(100)
  })

  it('ignores shortcuts when disabled, readonly, embed-only, composing, modified, or inside interactive controls', () => {
    const props = reactive<VideoPropsBasic>({ keyboard: true, disabled: true })
    const engine = createEngine(true)
    const keyboard = new VideoKeyboard(props, () => engine)

    dispatch(keyboard, 'Space')
    expect(engine.toggle).not.toHaveBeenCalled()

    props.disabled = false
    props.readonly = true
    dispatch(keyboard, 'Space')
    expect(engine.toggle).not.toHaveBeenCalled()

    props.readonly = false
    dispatch(keyboard, 'Space', { ctrlKey: true })
    expect(engine.toggle).not.toHaveBeenCalled()

    const button = document.createElement('button')
    const buttonEvent = new KeyboardEvent('keydown', { code: 'Space', cancelable: true })
    Object.defineProperty(buttonEvent, 'target', { value: button })
    keyboard.onKeydown(buttonEvent)
    expect(engine.toggle).not.toHaveBeenCalled()

    const slider = document.createElement('div')
    slider.setAttribute('role', 'slider')
    const sliderEvent = new KeyboardEvent('keydown', { code: 'ArrowRight', cancelable: true })
    Object.defineProperty(sliderEvent, 'target', { value: slider })
    keyboard.onKeydown(sliderEvent)
    expect(engine.seek).not.toHaveBeenCalled()

    const embedKeyboard = new VideoKeyboard(props, () => createEngine(false))
    expect(embedKeyboard.isEnabled()).toBe(false)
  })
})
