// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { registerVideoProviders } from '../../functions/videoProviderList'
import { Video } from '../Video'
import { VideoProviders } from '../Video/VideoProviders'

describe('Video facade', () => {
  afterEach(() => {
    VideoProviders.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('supports checking isControl() and switching sources while preserving event listeners', async () => {
    registerVideoProviders()
    const container = document.createElement('div')
    document.body.appendChild(container)

    const video = new Video('https://cdn.example.com/clip.mp4', container)
    expect(video.isControl()).toBe(true)
    expect(video.getProviderName()).toBe('direct')

    const readyListener = vi.fn()
    video.on('ready', readyListener)

    await video.mount()
    expect(readyListener).toHaveBeenCalledTimes(1)

    const videoElement = container.querySelector('video')
    if (videoElement) {
      vi.spyOn(videoElement, 'pause').mockImplementation(() => undefined)
    }

    // Switch to embed-only provider (Bilibili)
    await video.setSource('https://www.bilibili.com/video/BV12s411X7z3')
    expect(video.getProviderName()).toBe('bilibili')
    expect(video.isControl()).toBe(false)
    expect(video.getEmbedCode()).toContain('player.bilibili.com/player.html')
    expect(readyListener).toHaveBeenCalledTimes(2)

    await video.destroy()
  })

  it('reports providerNotFound to ErrorCenter for unrecognized URLs and unsupported controls', async () => {
    ErrorCenter.setIsConsole(false)
    const reportedCodes: string[] = []
    ErrorCenter.addHandler('video', (cause) => {
      reportedCodes.push(cause.code)
    })

    registerVideoProviders()

    const unknownVideo = new Video('https://unsupported.example.com/watch')
    expect(unknownVideo.isValid()).toBe(false)
    expect(unknownVideo.isControl()).toBe(false)
    expect(unknownVideo.getEmbedCode()).toBe('')
    expect(reportedCodes).toContain('providerNotFound')

    const embedOnlyVideo = new Video('https://ok.ru/video/1671026379292')
    expect(embedOnlyVideo.isControl()).toBe(false)
    await embedOnlyVideo.play()
    expect(reportedCodes).toContain('unsupportedControl')
  })

  it('avoids duplicate persisted listener entries when the same listener is attached twice', async () => {
    registerVideoProviders()
    const container = document.createElement('div')
    document.body.appendChild(container)

    const video = new Video('https://cdn.example.com/unique.mp4', container)
    const readyListener = vi.fn()

    video.on('ready', readyListener)
    video.on('ready', readyListener)

    await video.mount()
    expect(readyListener).toHaveBeenCalledTimes(1)

    const videoElement = container.querySelector('video')
    if (videoElement) {
      vi.spyOn(videoElement, 'pause').mockImplementation(() => undefined)
    }

    await video.destroy()
  })
})
