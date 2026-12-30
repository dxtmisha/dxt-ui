// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { VideoState } from '../VideoState'

describe('VideoState', () => {
  it('initializes with default idle state and supports updates', () => {
    const state = new VideoState()

    expect(state.getStatus()).toBe('idle')
    expect(state.isReady()).toBe(false)
    expect(state.isPaused()).toBe(true)
    expect(state.isPlaying()).toBe(false)

    state.update({
      status: 'playing',
      ready: true,
      currentTime: 12.5,
      duration: 120,
      buffered: 30,
      volume: 0.4,
      muted: false,
      playbackRate: 1.5,
      loop: true,
      fullscreen: true
    })

    expect(state.isPlaying()).toBe(true)
    expect(state.isPaused()).toBe(false)
    expect(state.getSnapshot()).toEqual({
      status: 'playing',
      ready: true,
      currentTime: 12.5,
      duration: 120,
      buffered: 30,
      volume: 0.4,
      muted: false,
      playbackRate: 1.5,
      loop: true,
      fullscreen: true,
      error: undefined
    })
  })

  it('clamps invalid numeric updates and resets cleanly', () => {
    const state = new VideoState()

    state.setCurrentTime(-10)
    state.setDuration(-5)
    state.setBuffered(-3)
    state.setVolume(4)
    state.setPlaybackRate(0)
    state.setError('boom')

    expect(state.getCurrentTime()).toBe(0)
    expect(state.getDuration()).toBe(0)
    expect(state.getBuffered()).toBe(0)
    expect(state.getVolume()).toBe(1)
    expect(state.getPlaybackRate()).toBe(0.1)
    expect(state.getError()).toBe('boom')

    state.reset()
    expect(state.getStatus()).toBe('idle')
    expect(state.getError()).toBeUndefined()
  })
})
