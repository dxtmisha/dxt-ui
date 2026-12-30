// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { VideoScriptLoader } from '../../Video/VideoScriptLoader'
import { VideoBunnyStream } from '../VideoBunnyStream'
import { VideoCloudflareStream } from '../VideoCloudflareStream'
import { VideoDailymotion } from '../VideoDailymotion'
import { VideoKinescope } from '../VideoKinescope'
import { VideoTwitch } from '../VideoTwitch'
import { VideoVimeo } from '../VideoVimeo'
import { VideoVk } from '../VideoVk'
import { VideoWistia } from '../VideoWistia'
import { VideoYouTube } from '../VideoYouTube'
import type {
  CloudflareStreamWindow,
  DailymotionWindow,
  KinescopeWindow,
  PlayerJsWindow,
  TwitchWindow,
  VimeoWindow,
  VkWindow,
  WistiaWindow,
  YouTubeWindow
} from '../../../types/videoSdkTypes'

describe('SDK-backed video providers', () => {
  afterEach(() => {
    const win = window as YouTubeWindow
      & VimeoWindow
      & DailymotionWindow
      & TwitchWindow
      & WistiaWindow
      & VkWindow
      & KinescopeWindow
      & PlayerJsWindow
      & CloudflareStreamWindow

    delete win.YT
    delete win.onYouTubeIframeAPIReady
    delete win.Vimeo
    delete win.dailymotion
    delete win.Twitch
    delete win._wq
    delete win.VK
    delete win.Kinescope
    delete win.onKinescopeIframeAPIReady
    delete win.playerjs
    delete win.Stream

    VideoScriptLoader.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.useRealTimers()
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('controls YouTube player, normalizes volume, polls time only while playing, and cleans up', async () => {
    vi.useFakeTimers()

    const mockPlayer = {
      playVideo: vi.fn(),
      pauseVideo: vi.fn(),
      stopVideo: vi.fn(),
      seekTo: vi.fn(),
      setVolume: vi.fn(),
      getVolume: vi.fn(() => 60),
      mute: vi.fn(),
      unMute: vi.fn(),
      isMuted: vi.fn(() => false),
      setPlaybackRate: vi.fn(),
      getPlaybackRate: vi.fn(() => 1),
      setLoop: vi.fn(),
      getCurrentTime: vi.fn(() => 15),
      getDuration: vi.fn(() => 120),
      getVideoLoadedFraction: vi.fn(() => 0.5),
      getPlayerState: vi.fn(() => 1),
      getIframe: vi.fn(() => document.createElement('iframe')),
      destroy: vi.fn()
    }

    let capturedEvents: {
      onReady?: (event: { target: typeof mockPlayer }) => void
      onStateChange?: (event: { data: number, target: typeof mockPlayer }) => void
    } = {}

    ;(window as YouTubeWindow).YT = {
      Player: vi.fn().mockImplementation(function (_element: HTMLElement, options: { events?: typeof capturedEvents }) {
        capturedEvents = options.events ?? {}
        return mockPlayer
      })
    }

    const container = document.createElement('div')
    document.body.appendChild(container)
    const youtube = new VideoYouTube('https://www.youtube.com/watch?v=dQw4w9WgXcQ', container, {
      volume: 0.6,
      timeUpdateIntervalMs: 100
    })

    await youtube.mount()
    capturedEvents.onReady?.({ target: mockPlayer })

    expect(youtube.isReady()).toBe(true)
    expect(mockPlayer.setVolume).toHaveBeenCalledWith(60)
    expect(youtube.getBuffered()).toBe(60)

    const timeSpy = vi.fn()
    youtube.on('timeupdate', timeSpy)

    capturedEvents.onStateChange?.({ data: 1, target: mockPlayer })
    await vi.advanceTimersByTimeAsync(250)
    expect(timeSpy.mock.calls.length).toBeGreaterThanOrEqual(2)

    await youtube.setVolume(0.35)
    expect(mockPlayer.setVolume).toHaveBeenCalledWith(35)

    await youtube.seek(45)
    expect(mockPlayer.seekTo).toHaveBeenCalledWith(45, true)

    await youtube.destroy()
    expect(mockPlayer.destroy).toHaveBeenCalledTimes(1)
  })

  it('defers YouTube play() cleanly until onReady attaches playVideo without throwing controlError', async () => {
    const stubPlayer: Record<string, unknown> = {}
    const playVideo = vi.fn()
    let capturedEvents: { onReady?: (event: { target: unknown }) => void } = {}

    ;(window as YouTubeWindow).YT = {
      Player: vi.fn().mockImplementation(function (_element: HTMLElement, options: { events?: typeof capturedEvents }) {
        capturedEvents = options.events ?? {}
        return stubPlayer
      })
    }

    const container = document.createElement('div')
    document.body.appendChild(container)
    const youtube = new VideoYouTube('https://www.youtube.com/watch?v=aqz-KE-bpKQ', container)
    const errorListener = vi.fn()
    youtube.on('error', errorListener)

    await youtube.mount()
    // Calling play() before YT.Player attaches playVideo (dismissPreviewAndPlay flow) must not error
    await youtube.play()

    expect(errorListener).not.toHaveBeenCalled()
    expect(youtube.getStatus()).not.toBe('error')

    // Simulate YT.Player attaching API methods when iframe finishes loading and fires onReady
    Object.assign(stubPlayer, {
      playVideo,
      pauseVideo: vi.fn(),
      stopVideo: vi.fn(),
      seekTo: vi.fn(),
      setVolume: vi.fn(),
      getVolume: vi.fn(() => 100),
      mute: vi.fn(),
      unMute: vi.fn(),
      isMuted: vi.fn(() => false),
      setPlaybackRate: vi.fn(),
      getPlaybackRate: vi.fn(() => 1),
      setLoop: vi.fn(),
      getCurrentTime: vi.fn(() => 0),
      getDuration: vi.fn(() => 60),
      getVideoLoadedFraction: vi.fn(() => 0),
      getPlayerState: vi.fn(() => 5),
      getIframe: vi.fn(() => document.createElement('iframe')),
      destroy: vi.fn()
    })

    capturedEvents.onReady?.({ target: stubPlayer })
    expect(youtube.isReady()).toBe(true)
    expect(playVideo).toHaveBeenCalledTimes(1)
    expect(errorListener).not.toHaveBeenCalled()

    await youtube.destroy()
  })

  it('controls Vimeo player via mocked Vimeo.Player SDK', async () => {
    const handlers = new Map<string, (data?: Record<string, unknown>) => void>()
    const mockPlayer = {
      play: vi.fn().mockResolvedValue(undefined),
      pause: vi.fn().mockResolvedValue(undefined),
      unload: vi.fn().mockResolvedValue(undefined),
      setCurrentTime: vi.fn().mockResolvedValue(30),
      getCurrentTime: vi.fn().mockResolvedValue(5),
      getDuration: vi.fn().mockResolvedValue(100),
      getVolume: vi.fn().mockResolvedValue(0.8),
      setVolume: vi.fn().mockResolvedValue(0.8),
      getMuted: vi.fn().mockResolvedValue(false),
      setMuted: vi.fn().mockResolvedValue(true),
      getPlaybackRate: vi.fn().mockResolvedValue(1),
      setPlaybackRate: vi.fn().mockResolvedValue(1.5),
      getLoop: vi.fn().mockResolvedValue(false),
      setLoop: vi.fn().mockResolvedValue(true),
      requestFullscreen: vi.fn().mockResolvedValue(undefined),
      exitFullscreen: vi.fn().mockResolvedValue(undefined),
      requestPictureInPicture: vi.fn().mockResolvedValue(undefined),
      exitPictureInPicture: vi.fn().mockResolvedValue(undefined),
      ready: vi.fn().mockResolvedValue(undefined),
      on: vi.fn((eventName: string, callback: (data?: Record<string, unknown>) => void) => handlers.set(eventName, callback)),
      off: vi.fn(),
      destroy: vi.fn().mockResolvedValue(undefined)
    }

    ;(window as VimeoWindow).Vimeo = {
      Player: vi.fn().mockImplementation(function () {
        return mockPlayer
      })
    }

    const container = document.createElement('div')
    const vimeo = new VideoVimeo('https://vimeo.com/123456789', container)
    await vimeo.mount()

    expect(vimeo.isReady()).toBe(true)
    expect(vimeo.getDuration()).toBe(100)

    await vimeo.play()
    await vimeo.seek(30)
    await vimeo.setPlaybackRate(1.5)
    await vimeo.setLoop(true)
    expect(mockPlayer.play).toHaveBeenCalledTimes(1)
    expect(mockPlayer.setCurrentTime).toHaveBeenCalledWith(30)
    expect(mockPlayer.setPlaybackRate).toHaveBeenCalledWith(1.5)
    expect(mockPlayer.setLoop).toHaveBeenCalledWith(true)

    handlers.get('play')?.({ seconds: 10 })
    expect(vimeo.isPlaying()).toBe(true)

    await vimeo.destroy()
    expect(mockPlayer.destroy).toHaveBeenCalledTimes(1)
  })

  it('controls Dailymotion Web SDK when playerId is present and falls back without playerId', async () => {
    const container = document.createElement('div')
    const fallback = new VideoDailymotion('https://www.dailymotion.com/video/x84sh87', container)
    expect(fallback.isControl()).toBe(false)
    await fallback.mount()
    expect(container.querySelector('iframe')?.src).toContain('player.html?video=x84sh87')
    await fallback.destroy()

    const mockPlayer = {
      play: vi.fn(),
      pause: vi.fn(),
      seek: vi.fn(),
      setVolume: vi.fn(),
      setMute: vi.fn(),
      setFullscreen: vi.fn(),
      getState: vi.fn().mockResolvedValue({ videoTime: 2, videoDuration: 90, playerVolume: 0.7, playerIsMuted: false }),
      on: vi.fn(),
      off: vi.fn(),
      destroy: vi.fn()
    }
    ;(window as DailymotionWindow).dailymotion = {
      createPlayer: vi.fn().mockResolvedValue(mockPlayer)
    }

    const controlled = new VideoDailymotion('https://geo.dailymotion.com/player/x8lr5.html?video=x84sh87', container)
    expect(controlled.isControl()).toBe(true)
    await controlled.mount()
    await controlled.play()
    await controlled.seek(20)
    expect(mockPlayer.play).toHaveBeenCalledTimes(1)
    expect(mockPlayer.seek).toHaveBeenCalledWith(20)
    await controlled.destroy()
    expect(mockPlayer.destroy).toHaveBeenCalledTimes(1)
  })

  it('controls Twitch VOD, VK, Kinescope, Bunny Stream, Cloudflare Stream, and Wistia via mocked SDKs', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    // Twitch
    const twitchPlayer = {
      play: vi.fn(),
      pause: vi.fn(),
      seek: vi.fn(),
      setVolume: vi.fn(),
      getVolume: vi.fn(() => 0.5),
      setMuted: vi.fn(),
      getMuted: vi.fn(() => false),
      getCurrentTime: vi.fn(() => 4),
      getDuration: vi.fn(() => 50),
      isPaused: vi.fn(() => true),
      addEventListener: vi.fn()
    }
    ;(window as TwitchWindow).Twitch = {
      Player: Object.assign(
        vi.fn().mockImplementation(function () {
          return twitchPlayer
        }),
        { READY: 'ready' }
      )
    }
    const twitch = new VideoTwitch('https://www.twitch.tv/videos/123456', container)
    await twitch.mount()
    await twitch.play()
    expect(twitchPlayer.play).toHaveBeenCalledTimes(1)
    await twitch.destroy()

    // VK
    const vkPlayer = {
      play: vi.fn(),
      pause: vi.fn(),
      seek: vi.fn(),
      getCurrentTime: vi.fn(() => 0),
      getDuration: vi.fn(() => 60),
      getVolume: vi.fn(() => 1),
      setVolume: vi.fn(),
      mute: vi.fn(),
      unmute: vi.fn(),
      isMuted: vi.fn(() => false),
      getState: vi.fn(() => 'paused'),
      on: vi.fn(),
      off: vi.fn(),
      destroy: vi.fn()
    }
    ;(window as VkWindow).VK = {
      VideoPlayer: vi.fn(() => vkPlayer)
    }
    const vk = new VideoVk('https://vkvideo.ru/video-123_456', container)
    await vk.mount()
    await vk.seek(11)
    expect(vkPlayer.seek).toHaveBeenCalledWith(11)
    await vk.destroy()
    expect(vkPlayer.destroy).toHaveBeenCalledTimes(1)

    // Kinescope
    const kinescopePlayer = {
      play: vi.fn().mockResolvedValue(undefined),
      pause: vi.fn().mockResolvedValue(undefined),
      stop: vi.fn().mockResolvedValue(undefined),
      seekTo: vi.fn().mockResolvedValue(undefined),
      getCurrentTime: vi.fn().mockResolvedValue(3),
      getDuration: vi.fn().mockResolvedValue(90),
      setVolume: vi.fn().mockResolvedValue(undefined),
      getVolume: vi.fn().mockResolvedValue(0.8),
      mute: vi.fn().mockResolvedValue(undefined),
      unmute: vi.fn().mockResolvedValue(undefined),
      isMuted: vi.fn().mockResolvedValue(false),
      setFullscreen: vi.fn().mockResolvedValue(undefined),
      on: vi.fn(),
      off: vi.fn(),
      destroy: vi.fn().mockResolvedValue(undefined)
    }
    ;(window as KinescopeWindow).Kinescope = {
      IframePlayer: {
        create: vi.fn().mockResolvedValue(kinescopePlayer)
      }
    }
    const kinescope = new VideoKinescope('https://kinescope.io/embed/2026abcd1234', container)
    await kinescope.mount()
    await kinescope.play()
    expect(kinescopePlayer.play).toHaveBeenCalledTimes(1)
    await kinescope.destroy()
    expect(kinescopePlayer.destroy).toHaveBeenCalledTimes(1)

    // Bunny Stream (Player.js volume normalized 0..100)
    const bunnyPlayer = {
      on: vi.fn(),
      off: vi.fn(),
      play: vi.fn(),
      pause: vi.fn(),
      setCurrentTime: vi.fn(),
      getCurrentTime: vi.fn(),
      getDuration: vi.fn(),
      setVolume: vi.fn(),
      getVolume: vi.fn(),
      mute: vi.fn(),
      unmute: vi.fn(),
      getMuted: vi.fn(),
      setLoop: vi.fn()
    }
    ;(window as PlayerJsWindow).playerjs = {
      Player: vi.fn().mockImplementation(function () {
        return bunnyPlayer
      })
    }
    const bunny = new VideoBunnyStream('https://iframe.mediadelivery.net/embed/1234/abcd-efgh', container)
    await bunny.mount()
    await bunny.setVolume(0.45)
    expect(bunnyPlayer.setVolume).toHaveBeenCalledWith(45)
    expect(bunnyPlayer.on).toHaveBeenCalled()
    await bunny.destroy()
    expect(bunnyPlayer.off).toHaveBeenCalledTimes(bunnyPlayer.on.mock.calls.length)

    // Cloudflare Stream
    const cloudflarePlayer = {
      play: vi.fn().mockResolvedValue(undefined),
      pause: vi.fn(),
      currentTime: 0,
      duration: 45,
      volume: 1,
      muted: false,
      playbackRate: 1,
      loop: false,
      paused: true,
      ended: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    }
    ;(window as CloudflareStreamWindow).Stream = vi.fn(() => cloudflarePlayer)
    const cloudflare = new VideoCloudflareStream('https://customer-abc123.cloudflarestream.com/uid12345/iframe', container)
    await cloudflare.mount()
    await cloudflare.setPlaybackRate(1.25)
    expect(cloudflarePlayer.playbackRate).toBe(1.25)
    await cloudflare.destroy()

    // Wistia (script load stubbed via existing script load event)
    const wistiaHandle = {
      play: vi.fn(),
      pause: vi.fn(),
      time: vi.fn(() => 0),
      duration: vi.fn(() => 75),
      volume: vi.fn(() => 1),
      mute: vi.fn(),
      unmute: vi.fn(),
      playbackRate: vi.fn(() => 1),
      state: vi.fn(() => 'paused'),
      requestFullscreen: vi.fn(),
      cancelFullscreen: vi.fn(),
      bind: vi.fn(),
      unbind: vi.fn(),
      remove: vi.fn()
    }
    vi.spyOn(VideoScriptLoader, 'load').mockImplementation(async () => {
      const queue = (window as WistiaWindow)._wq
      queue?.[0]?.onReady(wistiaHandle)
    })
    const wistia = new VideoWistia('https://home.wistia.com/medias/abcde12345', container)
    await wistia.mount()
    await wistia.play()
    expect(wistiaHandle.play).toHaveBeenCalledTimes(1)
    await wistia.destroy()
    expect(wistiaHandle.remove).toHaveBeenCalledTimes(1)
  })

  it('removes listeners and ignores late callbacks after destroy across SDK providers', async () => {
    vi.useFakeTimers()
    const container = document.createElement('div')
    document.body.appendChild(container)

    // Twitch: removeEventListener + no polling on late play
    const twitchListeners = new Map<string, () => void>()
    const twitchPlayer = {
      play: vi.fn(),
      pause: vi.fn(),
      seek: vi.fn(),
      setVolume: vi.fn(),
      getVolume: vi.fn(() => 0.5),
      setMuted: vi.fn(),
      getMuted: vi.fn(() => false),
      getCurrentTime: vi.fn(() => 4),
      getDuration: vi.fn(() => 50),
      isPaused: vi.fn(() => true),
      addEventListener: vi.fn((eventName: string, callback: () => void) => twitchListeners.set(eventName, callback)),
      removeEventListener: vi.fn()
    }
    ;(window as TwitchWindow).Twitch = {
      Player: Object.assign(
        vi.fn().mockImplementation(function () {
          return twitchPlayer
        }),
        { READY: 'ready', PLAY: 'play' }
      )
    }
    const twitch = new VideoTwitch('https://www.twitch.tv/videos/123456', container, { timeUpdateIntervalMs: 100 })
    await twitch.mount()
    const twitchPlayListener = vi.fn()
    twitch.on('play', twitchPlayListener)
    await twitch.destroy()
    expect(twitchPlayer.removeEventListener).toHaveBeenCalledTimes(twitchPlayer.addEventListener.mock.calls.length)
    twitchListeners.get('play')?.()
    await vi.advanceTimersByTimeAsync(250)
    expect(twitchPlayListener).not.toHaveBeenCalled()
    expect(twitchPlayer.getCurrentTime).not.toHaveBeenCalled()

    // Vimeo: ignores late events after destroy
    const vimeoListeners = new Map<string, (data?: Record<string, unknown>) => void>()
    const vimeoPlayer = {
      play: vi.fn().mockResolvedValue(undefined),
      pause: vi.fn().mockResolvedValue(undefined),
      unload: vi.fn().mockResolvedValue(undefined),
      setCurrentTime: vi.fn().mockResolvedValue(0),
      getCurrentTime: vi.fn().mockResolvedValue(0),
      getDuration: vi.fn().mockResolvedValue(10),
      getVolume: vi.fn().mockResolvedValue(1),
      setVolume: vi.fn().mockResolvedValue(1),
      getMuted: vi.fn().mockResolvedValue(false),
      setMuted: vi.fn().mockResolvedValue(false),
      getPlaybackRate: vi.fn().mockResolvedValue(1),
      setPlaybackRate: vi.fn().mockResolvedValue(1),
      getLoop: vi.fn().mockResolvedValue(false),
      setLoop: vi.fn().mockResolvedValue(false),
      requestFullscreen: vi.fn().mockResolvedValue(undefined),
      exitFullscreen: vi.fn().mockResolvedValue(undefined),
      requestPictureInPicture: vi.fn().mockResolvedValue(undefined),
      exitPictureInPicture: vi.fn().mockResolvedValue(undefined),
      ready: vi.fn().mockResolvedValue(undefined),
      on: vi.fn((eventName: string, callback: (data?: Record<string, unknown>) => void) => vimeoListeners.set(eventName, callback)),
      off: vi.fn(),
      destroy: vi.fn().mockResolvedValue(undefined)
    }
    ;(window as VimeoWindow).Vimeo = {
      Player: vi.fn().mockImplementation(function () {
        return vimeoPlayer
      })
    }
    const vimeo = new VideoVimeo('https://vimeo.com/123456789', container)
    await vimeo.mount()
    const vimeoPlayListener = vi.fn()
    vimeo.on('play', vimeoPlayListener)
    await vimeo.destroy()
    vimeoListeners.get('play')?.({ seconds: 5 })
    expect(vimeoPlayListener).not.toHaveBeenCalled()

    // VK: ignores late events after destroy
    const vkListeners = new Map<string, (state?: Record<string, unknown>) => void>()
    const vkPlayer = {
      play: vi.fn(),
      pause: vi.fn(),
      seek: vi.fn(),
      getCurrentTime: vi.fn(() => 0),
      getDuration: vi.fn(() => 60),
      getVolume: vi.fn(() => 1),
      setVolume: vi.fn(),
      mute: vi.fn(),
      unmute: vi.fn(),
      isMuted: vi.fn(() => false),
      getState: vi.fn(() => 'paused'),
      on: vi.fn((eventName: string, callback: (state?: Record<string, unknown>) => void) => vkListeners.set(eventName, callback)),
      off: vi.fn(),
      destroy: vi.fn()
    }
    ;(window as VkWindow).VK = { VideoPlayer: vi.fn(() => vkPlayer) }
    const vk = new VideoVk('https://vkvideo.ru/video-123_456', container)
    await vk.mount()
    const vkPlayListener = vi.fn()
    vk.on('play', vkPlayListener)
    await vk.destroy()
    vkListeners.get('started')?.({ time: 3 })
    expect(vkPlayListener).not.toHaveBeenCalled()

    // Dailymotion: removes container and ignores late events
    const dmListeners = new Map<string, (state?: Record<string, unknown>) => void>()
    const dmPlayer = {
      play: vi.fn(),
      pause: vi.fn(),
      seek: vi.fn(),
      setVolume: vi.fn(),
      setMute: vi.fn(),
      setFullscreen: vi.fn(),
      getState: vi.fn().mockResolvedValue({ videoTime: 0, videoDuration: 30, playerVolume: 1, playerIsMuted: false }),
      on: vi.fn((eventName: string, callback: (state?: Record<string, unknown>) => void) => dmListeners.set(eventName, callback)),
      off: vi.fn(),
      destroy: vi.fn()
    }
    ;(window as DailymotionWindow).dailymotion = { createPlayer: vi.fn().mockResolvedValue(dmPlayer) }
    const dm = new VideoDailymotion('https://geo.dailymotion.com/player/x8lr5.html?video=x84sh87', container)
    await dm.mount()
    expect(container.childElementCount).toBe(1)
    const dmPlayListener = vi.fn()
    dm.on('play', dmPlayListener)
    await dm.destroy()
    expect(container.childElementCount).toBe(0)
    dmListeners.get('play')?.()
    expect(dmPlayListener).not.toHaveBeenCalled()

    // Wistia: calls unbind on destroy and preserves muted on volumechange(0)
    const wistiaListeners = new Map<string, (...argumentsList: unknown[]) => void>()
    const wistiaHandle = {
      play: vi.fn(),
      pause: vi.fn(),
      time: vi.fn(() => 0),
      duration: vi.fn(() => 75),
      volume: vi.fn(() => 1),
      mute: vi.fn(),
      unmute: vi.fn(),
      isMuted: vi.fn(() => false),
      playbackRate: vi.fn(() => 1),
      state: vi.fn(() => 'paused'),
      requestFullscreen: vi.fn(),
      cancelFullscreen: vi.fn(),
      bind: vi.fn((eventName: string, callback: (...argumentsList: unknown[]) => void) => wistiaListeners.set(eventName, callback)),
      unbind: vi.fn(),
      remove: vi.fn()
    }
    vi.spyOn(VideoScriptLoader, 'load').mockImplementation(async () => {
      const queue = (window as WistiaWindow)._wq
      queue?.[queue.length - 1]?.onReady(wistiaHandle)
    })
    const wistia = new VideoWistia('https://home.wistia.com/medias/abcde12345', container, { muted: false })
    await wistia.mount()
    wistiaListeners.get('volumechange')?.(0)
    expect(wistia.getVolume()).toBe(0)
    expect(wistia.isMuted()).toBe(false)
    await wistia.destroy()
    expect(wistiaHandle.unbind).toHaveBeenCalledTimes(wistiaHandle.bind.mock.calls.length)

    // YouTube: ignores late onStateChange(1) after destroy (zero polling ticks)
    let ytEvents: { onStateChange?: (event: { data: number, target: unknown }) => void } = {}
    const ytPlayer = {
      playVideo: vi.fn(),
      pauseVideo: vi.fn(),
      stopVideo: vi.fn(),
      seekTo: vi.fn(),
      setVolume: vi.fn(),
      getVolume: vi.fn(() => 50),
      mute: vi.fn(),
      unMute: vi.fn(),
      isMuted: vi.fn(() => false),
      setPlaybackRate: vi.fn(),
      getPlaybackRate: vi.fn(() => 1),
      setLoop: vi.fn(),
      getCurrentTime: vi.fn(() => 1),
      getDuration: vi.fn(() => 60),
      getVideoLoadedFraction: vi.fn(() => 0.1),
      getPlayerState: vi.fn(() => 1),
      getIframe: vi.fn(() => document.createElement('iframe')),
      destroy: vi.fn()
    }
    ;(window as YouTubeWindow).YT = {
      Player: vi.fn().mockImplementation(function (_element: HTMLElement, options: { events?: typeof ytEvents }) {
        ytEvents = options.events ?? {}
        return ytPlayer
      })
    }
    const youtube = new VideoYouTube('https://www.youtube.com/watch?v=dQw4w9WgXcQ', container, { timeUpdateIntervalMs: 100 })
    await youtube.mount()
    await youtube.destroy()
    ytEvents.onStateChange?.({ data: 1, target: ytPlayer })
    await vi.advanceTimersByTimeAsync(250)
    expect(ytPlayer.getCurrentTime).not.toHaveBeenCalled()

    // Kinescope: ignores late events after destroy
    const kinescopeListeners = new Map<string, (event: { data?: Record<string, unknown> }) => void>()
    const kinescopePlayer = {
      play: vi.fn().mockResolvedValue(undefined),
      pause: vi.fn().mockResolvedValue(undefined),
      stop: vi.fn().mockResolvedValue(undefined),
      seekTo: vi.fn().mockResolvedValue(undefined),
      getCurrentTime: vi.fn().mockResolvedValue(0),
      getDuration: vi.fn().mockResolvedValue(90),
      setVolume: vi.fn().mockResolvedValue(undefined),
      getVolume: vi.fn().mockResolvedValue(1),
      mute: vi.fn().mockResolvedValue(undefined),
      unmute: vi.fn().mockResolvedValue(undefined),
      isMuted: vi.fn().mockResolvedValue(false),
      setFullscreen: vi.fn().mockResolvedValue(undefined),
      on: vi.fn((eventName: string, callback: (event: { data?: Record<string, unknown> }) => void) => kinescopeListeners.set(eventName, callback)),
      off: vi.fn(),
      destroy: vi.fn().mockResolvedValue(undefined)
    }
    ;(window as KinescopeWindow).Kinescope = {
      IframePlayer: { create: vi.fn().mockResolvedValue(kinescopePlayer) }
    }
    const kinescope = new VideoKinescope('https://kinescope.io/embed/2026abcd1234', container)
    await kinescope.mount()
    const kinescopePlayListener = vi.fn()
    kinescope.on('play', kinescopePlayListener)
    await kinescope.destroy()
    kinescopeListeners.get('play')?.({ data: { currentTime: 2 } })
    expect(kinescopePlayListener).not.toHaveBeenCalled()
  })

  it('reports mountError with sdkUnavailable when Wistia, YouTube, or Kinescope ready hooks time out', async () => {
    vi.useFakeTimers()
    ErrorCenter.setIsConsole(false)
    vi.spyOn(VideoScriptLoader, 'load').mockResolvedValue(undefined)

    const container = document.createElement('div')
    document.body.appendChild(container)

    const wistia = new VideoWistia('https://home.wistia.com/medias/abcde12345', container)
    const wistiaError = vi.fn()
    wistia.on('error', wistiaError)
    const wistiaMount = wistia.mount()
    await vi.advanceTimersByTimeAsync(10000)
    await wistiaMount
    expect(wistia.getStatus()).toBe('error')
    expect(wistiaError).toHaveBeenCalledTimes(1)
    expect(wistiaError.mock.calls[0]?.[0]?.error).toMatchObject({ name: 'ErrorCenterError' })

    const youtube = new VideoYouTube('https://www.youtube.com/watch?v=dQw4w9WgXcQ', container)
    const youtubeError = vi.fn()
    youtube.on('error', youtubeError)
    const youtubeMount = youtube.mount()
    await vi.advanceTimersByTimeAsync(10000)
    await youtubeMount
    expect(youtube.getStatus()).toBe('error')
    expect(youtubeError).toHaveBeenCalledTimes(1)
    expect(youtubeError.mock.calls[0]?.[0]?.error).toMatchObject({ name: 'ErrorCenterError' })

    const kinescope = new VideoKinescope('https://kinescope.io/embed/2026abcd1234', container)
    const kinescopeError = vi.fn()
    kinescope.on('error', kinescopeError)
    const kinescopeMount = kinescope.mount()
    await vi.advanceTimersByTimeAsync(10000)
    await kinescopeMount
    expect(kinescope.getStatus()).toBe('error')
    expect(kinescopeError).toHaveBeenCalledTimes(1)
    expect(kinescopeError.mock.calls[0]?.[0]?.error).toMatchObject({ name: 'ErrorCenterError' })
  })

  it('exposes accurate hideControls capabilities and passes chromeless options for Wistia when controls are disabled', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    const youtube = new VideoYouTube('https://www.youtube.com/watch?v=dQw4w9WgXcQ', container, { controls: false })
    const vimeo = new VideoVimeo('https://vimeo.com/22439234', container, { controls: false })
    const wistia = new VideoWistia('https://home.wistia.com/medias/abcde12345', container, { controls: false })
    const cloudflare = new VideoCloudflareStream('https://customer-abc123.cloudflarestream.com/uid12345/iframe', container, { controls: false })
    const kinescope = new VideoKinescope('https://kinescope.io/embed/2026abcd1234', container, { controls: false })
    const twitch = new VideoTwitch('https://www.twitch.tv/videos/123456', container, { controls: false })
    const vk = new VideoVk('https://vkvideo.ru/video-123_456', container, { controls: false })
    const bunny = new VideoBunnyStream('https://iframe.mediadelivery.net/embed/1234/abcd-efgh', container, { controls: false })
    const dailymotion = new VideoDailymotion('https://geo.dailymotion.com/player/x8lr5.html?video=x84sh87', container, { controls: false })

    expect(youtube.hasCapability('hideControls')).toBe(true)
    expect(vimeo.hasCapability('hideControls')).toBe(true)
    expect(wistia.hasCapability('hideControls')).toBe(true)
    expect(cloudflare.hasCapability('hideControls')).toBe(true)
    expect(kinescope.hasCapability('hideControls')).toBe(true)
    expect(twitch.hasCapability('hideControls')).toBe(true)

    expect(vk.hasCapability('hideControls')).toBe(false)
    expect(bunny.hasCapability('hideControls')).toBe(false)
    expect(dailymotion.hasCapability('hideControls')).toBe(false)

    expect(youtube.getEmbedUrl()).toContain('controls=0')
    expect(youtube.getEmbedUrl()).toContain('fs=0')
    expect(wistia.getEmbedUrl()).toContain('chromeless=true')
    expect(wistia.getEmbedUrl()).toContain('playBarControl=false')

    const wistiaHandle = {
      play: vi.fn(),
      pause: vi.fn(),
      time: vi.fn(() => 0),
      duration: vi.fn(() => 30),
      volume: vi.fn(() => 1),
      mute: vi.fn(),
      unmute: vi.fn(),
      playbackRate: vi.fn(() => 1),
      state: vi.fn(() => 'paused'),
      requestFullscreen: vi.fn(),
      cancelFullscreen: vi.fn(),
      bind: vi.fn(),
      unbind: vi.fn(),
      remove: vi.fn()
    }
    vi.spyOn(VideoScriptLoader, 'load').mockImplementation(async () => {
      const queue = (window as WistiaWindow)._wq
      queue?.[queue.length - 1]?.onReady(wistiaHandle)
    })

    await wistia.mount()
    const queuedEntry = (window as WistiaWindow)._wq?.[0]
    expect(queuedEntry?.options).toMatchObject({
      controlsVisibleOnLoad: false,
      playBarControl: false,
      chromeless: true
    })
    await wistia.destroy()
  })
})
