// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { VideoRutube } from '../VideoRutube'
import { VideoTikTok } from '../VideoTikTok'

describe('postMessage providers (Rutube & TikTok)', () => {
  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('controls Rutube via JSON postMessage and isolates events by origin and source', async () => {
    const containerOne = document.createElement('div')
    const containerTwo = document.createElement('div')
    document.body.append(containerOne, containerTwo)

    const first = new VideoRutube('https://rutube.ru/video/c6bc4d620b1fe9618a2a4d0f1d8c1d4c/', containerOne)
    const second = new VideoRutube('https://rutube.ru/video/d6bc4d620b1fe9618a2a4d0f1d8c1d4d/', containerTwo)

    await first.mount()
    await second.mount()

    const iframeOne = containerOne.querySelector('iframe') as HTMLIFrameElement
    const iframeTwo = containerTwo.querySelector('iframe') as HTMLIFrameElement
    const postSpy = vi.spyOn(iframeOne.contentWindow as Window, 'postMessage')

    await first.play()
    await first.seek(25)
    await first.setVolume(0.4)
    await first.mute()
    await first.pause()
    await first.stop()

    expect(postSpy).toHaveBeenCalledWith(JSON.stringify({ type: 'player:play', data: {} }), 'https://rutube.ru')
    expect(postSpy).toHaveBeenCalledWith(JSON.stringify({ type: 'player:setCurrentTime', data: { time: 25 } }), 'https://rutube.ru')
    expect(postSpy).toHaveBeenCalledWith(JSON.stringify({ type: 'player:setVolume', data: { volume: 0.4 } }), 'https://rutube.ru')
    expect(postSpy).toHaveBeenCalledWith(JSON.stringify({ type: 'player:mute', data: {} }), 'https://rutube.ru')
    expect(postSpy).toHaveBeenCalledWith(JSON.stringify({ type: 'player:pause', data: {} }), 'https://rutube.ru')
    expect(postSpy).toHaveBeenCalledWith(JSON.stringify({ type: 'player:stop', data: {} }), 'https://rutube.ru')

    const readyFirst = vi.fn()
    const readySecond = vi.fn()
    first.on('ready', readyFirst)
    second.on('ready', readySecond)

    // Untrusted origin ignored
    window.dispatchEvent(new MessageEvent('message', {
      origin: 'https://evil.example',
      source: iframeOne.contentWindow,
      data: JSON.stringify({ type: 'player:ready', data: {} })
    }))
    expect(readyFirst).not.toHaveBeenCalled()

    // Message from iframeOne only updates first instance
    window.dispatchEvent(new MessageEvent('message', {
      origin: 'https://rutube.ru',
      source: iframeOne.contentWindow,
      data: JSON.stringify({ type: 'player:ready', data: {} })
    }))
    expect(readyFirst).toHaveBeenCalledTimes(1)
    expect(readySecond).not.toHaveBeenCalled()

    // Duration & time updates
    window.dispatchEvent(new MessageEvent('message', {
      origin: 'https://rutube.ru',
      source: iframeTwo.contentWindow,
      data: JSON.stringify({ type: 'player:durationChange', data: { duration: 154.3 } })
    }))
    expect(second.getDuration()).toBe(154.3)
    expect(first.getDuration()).toBe(0)

    await first.destroy()
    await second.destroy()
  })

  it('controls TikTok via x-tiktok-player postMessage and handles events safely', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    const tiktok = new VideoTikTok('https://www.tiktok.com/@creator/video/6718335390845095173', container)
    await tiktok.mount()

    const iframe = container.querySelector('iframe') as HTMLIFrameElement
    const postSpy = vi.spyOn(iframe.contentWindow as Window, 'postMessage')

    await tiktok.play()
    await tiktok.seek(12)
    await tiktok.mute()
    await tiktok.unmute()
    await tiktok.pause()

    expect(postSpy).toHaveBeenCalledWith({ 'type': 'play', 'x-tiktok-player': true }, 'https://www.tiktok.com')
    expect(postSpy).toHaveBeenCalledWith({ 'type': 'seekTo', 'value': 12, 'x-tiktok-player': true }, 'https://www.tiktok.com')
    expect(postSpy).toHaveBeenCalledWith({ 'type': 'mute', 'x-tiktok-player': true }, 'https://www.tiktok.com')
    expect(postSpy).toHaveBeenCalledWith({ 'type': 'unMute', 'x-tiktok-player': true }, 'https://www.tiktok.com')
    expect(postSpy).toHaveBeenCalledWith({ 'type': 'pause', 'x-tiktok-player': true }, 'https://www.tiktok.com')

    window.dispatchEvent(new MessageEvent('message', {
      origin: 'https://www.tiktok.com',
      source: iframe.contentWindow,
      data: { 'type': 'onPlayerReady', 'x-tiktok-player': true }
    }))
    expect(tiktok.isReady()).toBe(true)

    window.dispatchEvent(new MessageEvent('message', {
      origin: 'https://www.tiktok.com',
      source: iframe.contentWindow,
      data: { 'type': 'onCurrentTime', 'value': { currentTime: 8, duration: 60 }, 'x-tiktok-player': true }
    }))
    expect(tiktok.getCurrentTime()).toBe(8)
    expect(tiktok.getDuration()).toBe(60)

    await tiktok.destroy()
  })

  it('preserves muted on Rutube volumeChange without muted flag, resets time on stopped, and ignores late messages', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    const rutube = new VideoRutube('https://rutube.ru/video/c6bc4d620b1fe9618a2a4d0f1d8c1d4c/', container, {
      muted: false
    })
    await rutube.mount()
    const iframe = container.querySelector('iframe') as HTMLIFrameElement

    window.dispatchEvent(new MessageEvent('message', {
      origin: 'https://rutube.ru',
      source: iframe.contentWindow,
      data: JSON.stringify({ type: 'player:volumeChange', data: { volume: 0 } })
    }))
    expect(rutube.getVolume()).toBe(0)
    expect(rutube.isMuted()).toBe(false)

    window.dispatchEvent(new MessageEvent('message', {
      origin: 'https://rutube.ru',
      source: iframe.contentWindow,
      data: JSON.stringify({ type: 'player:currentTime', data: { time: 42 } })
    }))
    expect(rutube.getCurrentTime()).toBe(42)

    window.dispatchEvent(new MessageEvent('message', {
      origin: 'https://rutube.ru',
      source: iframe.contentWindow,
      data: JSON.stringify({ type: 'player:changeState', data: { state: 'stopped' } })
    }))
    expect(rutube.getCurrentTime()).toBe(0)

    const playListener = vi.fn()
    rutube.on('play', playListener)
    await rutube.destroy()

    window.dispatchEvent(new MessageEvent('message', {
      origin: 'https://rutube.ru',
      source: iframe.contentWindow,
      data: JSON.stringify({ type: 'player:changeState', data: { state: 'playing' } })
    }))
    expect(playListener).not.toHaveBeenCalled()
  })

  it('ignores TikTok messages after destroy', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    const tiktok = new VideoTikTok('https://www.tiktok.com/@creator/video/6718335390845095173', container)
    await tiktok.mount()
    const iframe = container.querySelector('iframe') as HTMLIFrameElement

    const readyListener = vi.fn()
    tiktok.on('ready', readyListener)
    await tiktok.destroy()

    window.dispatchEvent(new MessageEvent('message', {
      origin: 'https://www.tiktok.com',
      source: iframe.contentWindow,
      data: { 'type': 'onPlayerReady', 'x-tiktok-player': true }
    }))
    expect(readyListener).not.toHaveBeenCalled()
  })
})
