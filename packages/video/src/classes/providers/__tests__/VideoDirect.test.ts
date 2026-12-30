// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { VideoDirect } from '../VideoDirect'

describe('VideoDirect', () => {
  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('mounts a <video> inside a container, controls playback, relays events, and cleans up on destroy', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    const controller = new VideoDirect('https://cdn.example.com/movie.mp4', container, {
      volume: 0.5,
      loop: true,
      muted: false,
      controls: true
    })

    const events: string[] = []
    controller.on('ready', () => events.push('ready'))
    controller.on('play', () => events.push('play'))
    controller.on('pause', () => events.push('pause'))
    controller.on('seeked', () => events.push('seeked'))
    controller.on('destroy', () => events.push('destroy'))

    expect(controller.isControl()).toBe(true)

    await controller.mount()

    const videoElement = container.querySelector('video')
    expect(videoElement).not.toBeNull()
    expect(videoElement?.src).toBe('https://cdn.example.com/movie.mp4')
    expect(videoElement?.volume).toBe(0.5)
    expect(videoElement?.loop).toBe(true)

    const playSpy = vi.spyOn(videoElement as HTMLVideoElement, 'play').mockResolvedValue(undefined)
    const pauseSpy = vi.spyOn(videoElement as HTMLVideoElement, 'pause').mockImplementation(() => undefined)

    await controller.play()
    videoElement?.dispatchEvent(new Event('play'))
    expect(playSpy).toHaveBeenCalledTimes(1)
    expect(controller.isPlaying()).toBe(true)

    await controller.seek(42)
    expect(videoElement?.currentTime).toBe(42)

    await controller.pause()
    videoElement?.dispatchEvent(new Event('pause'))
    expect(pauseSpy).toHaveBeenCalledTimes(1)
    expect(controller.isPaused()).toBe(true)

    await controller.setVolume(0.25)
    expect(videoElement?.volume).toBe(0.25)

    await controller.setMuted(true)
    expect(videoElement?.muted).toBe(true)

    await controller.setPlaybackRate(1.5)
    expect(videoElement?.playbackRate).toBe(1.5)

    await controller.stop()
    expect(videoElement?.currentTime).toBe(0)

    await controller.destroy()
    expect(container.querySelector('video')).toBeNull()
    expect(events).toEqual(['ready', 'play', 'seeked', 'pause', 'destroy'])
  })

  it('attaches to an existing <video> element without removing it on destroy', async () => {
    const videoElement = document.createElement('video')
    document.body.appendChild(videoElement)
    vi.spyOn(videoElement, 'pause').mockImplementation(() => undefined)

    const controller = new VideoDirect('https://cdn.example.com/existing.mp4', videoElement)
    await controller.mount()

    expect(videoElement.src).toBe('https://cdn.example.com/existing.mp4')

    await controller.destroy()
    expect(document.body.contains(videoElement)).toBe(true)
  })

  it('keeps muted consistent when setVolume(0) is called and persists pre-mount settings', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    const controller = new VideoDirect('https://cdn.example.com/audio.mp4', container, {
      muted: false,
      volume: 0.8
    })

    await controller.mount()
    const videoElement = container.querySelector('video') as HTMLVideoElement
    vi.spyOn(videoElement, 'pause').mockImplementation(() => undefined)

    await controller.setVolume(0)
    expect(controller.getVolume()).toBe(0)
    expect(controller.isMuted()).toBe(false)
    expect(videoElement.muted).toBe(false)

    await controller.destroy()
  })

  it('applies deferred startTime once on loadedmetadata and enforces endTime on timeupdate', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    const controller = new VideoDirect('https://cdn.example.com/clip.mp4', container, {
      startTime: 15,
      endTime: 30
    })

    await controller.mount()
    const videoElement = container.querySelector('video') as HTMLVideoElement
    const pauseSpy = vi.spyOn(videoElement, 'pause').mockImplementation(() => undefined)
    Object.defineProperty(videoElement, 'paused', { value: false, configurable: true })

    // Not applied synchronously when readyState === 0
    expect(videoElement.currentTime).toBe(0)

    videoElement.dispatchEvent(new Event('loadedmetadata'))
    expect(videoElement.currentTime).toBe(15)

    // Subsequent loadedmetadata does not overwrite user seek
    videoElement.currentTime = 22
    videoElement.dispatchEvent(new Event('loadedmetadata'))
    expect(videoElement.currentTime).toBe(22)

    // Reaching endTime pauses playback once
    videoElement.currentTime = 30
    videoElement.dispatchEvent(new Event('timeupdate'))
    videoElement.dispatchEvent(new Event('timeupdate'))
    expect(pauseSpy).toHaveBeenCalledTimes(1)

    const playListener = vi.fn()
    controller.on('play', playListener)
    await controller.destroy()

    // Late DOM event after destroy must be ignored
    videoElement.dispatchEvent(new Event('play'))
    expect(playListener).not.toHaveBeenCalled()
  })
})
