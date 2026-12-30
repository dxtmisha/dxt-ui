/** Minimal YouTube IFrame API player contract / Минимальный контракт плеера YouTube IFrame API */
export interface YouTubePlayerInstance {
  playVideo(): void
  pauseVideo(): void
  stopVideo(): void
  seekTo(seconds: number, allowSeekAhead?: boolean): void
  setVolume(volume: number): void
  getVolume(): number
  mute(): void
  unMute(): void
  isMuted(): boolean
  setPlaybackRate(suggestedRate: number): void
  getPlaybackRate(): number
  setLoop(loopPlaylists: boolean): void
  getCurrentTime(): number
  getDuration(): number
  getVideoLoadedFraction(): number
  getPlayerState(): number
  getIframe(): HTMLIFrameElement
  destroy(): void
}

/** Options passed to `new YT.Player(...)` / Опции конструктора `YT.Player` */
export interface YouTubePlayerOptions {
  videoId: string
  width?: number | string
  height?: number | string
  host?: string
  playerVars?: Record<string, string | number | undefined>
  events?: {
    onReady?: (event: { target: YouTubePlayerInstance }) => void
    onStateChange?: (event: { data: number, target: YouTubePlayerInstance }) => void
    onPlaybackRateChange?: (event: { data: number, target: YouTubePlayerInstance }) => void
    onError?: (event: { data: number, target: YouTubePlayerInstance }) => void
  }
}

/** Global `window.YT` namespace subset / Подмножество глобального пространства имён `window.YT` */
export interface YouTubeNamespace {
  Player: new (element: HTMLElement | string, options: YouTubePlayerOptions) => YouTubePlayerInstance
  PlayerState?: {
    UNSTARTED?: number
    ENDED?: number
    PLAYING?: number
    PAUSED?: number
    BUFFERING?: number
    CUED?: number
  }
}

/** Browser window augmented with YouTube API globals / Окно браузера с глобальными объектами YouTube API */
export interface YouTubeWindow extends Window {
  YT?: YouTubeNamespace
  onYouTubeIframeAPIReady?: () => void
}

/** Vimeo player event callback / Колбэк события Vimeo player.js */
export type VimeoEventCallback = (data?: Record<string, unknown>) => void

/** Minimal Vimeo Player SDK contract / Минимальный контракт Vimeo Player SDK */
export interface VimeoPlayerInstance {
  play(): Promise<void>
  pause(): Promise<void>
  unload(): Promise<void>
  setCurrentTime(seconds: number): Promise<number>
  getCurrentTime(): Promise<number>
  getDuration(): Promise<number>
  getVolume(): Promise<number>
  setVolume(volume: number): Promise<number>
  getMuted(): Promise<boolean>
  setMuted(muted: boolean): Promise<boolean>
  getPlaybackRate(): Promise<number>
  setPlaybackRate(playbackRate: number): Promise<number>
  getLoop(): Promise<boolean>
  setLoop(loop: boolean): Promise<boolean>
  requestFullscreen(): Promise<void>
  exitFullscreen(): Promise<void>
  requestPictureInPicture(): Promise<void>
  exitPictureInPicture(): Promise<void>
  ready(): Promise<void>
  on(eventName: string, callback: VimeoEventCallback): void
  off(eventName: string, callback?: VimeoEventCallback): void
  destroy(): Promise<void>
}

/** Options passed to `new Vimeo.Player(...)` / Опции конструктора `Vimeo.Player` */
export interface VimeoPlayerOptions {
  id?: number | string
  url?: string
  width?: number | string
  height?: number | string
  autoplay?: boolean
  muted?: boolean
  loop?: boolean
  controls?: boolean
  playsinline?: boolean
  dnt?: boolean
  title?: boolean
  byline?: boolean
  portrait?: boolean
  background?: boolean
  color?: string
}

/** Global `window.Vimeo` namespace subset / Подмножество `window.Vimeo` */
export interface VimeoNamespace {
  Player: new (element: HTMLElement | HTMLIFrameElement | string, options?: VimeoPlayerOptions) => VimeoPlayerInstance
}

/** Browser window augmented with Vimeo SDK globals / Окно браузера с глобальным объектом Vimeo */
export interface VimeoWindow extends Window {
  Vimeo?: VimeoNamespace
}

/** Minimal Dailymotion player event callback / Колбэк события Dailymotion Web SDK */
export type DailymotionEventCallback = (state?: Record<string, unknown>) => void

/** Minimal Dailymotion Web SDK player contract / Минимальный контракт Dailymotion Web SDK */
export interface DailymotionPlayerInstance {
  play(): void
  pause(): void
  seek(seconds: number): void
  setVolume(volume: number): void
  setMute(muted: boolean): void
  setFullscreen(fullscreen: boolean): void
  getState(): Promise<Record<string, unknown>>
  on(eventName: string, callback: DailymotionEventCallback): void
  off(eventName: string, callback?: DailymotionEventCallback): void
  destroy(): void
}

/** Options passed to `dailymotion.createPlayer(...)` / Опции `dailymotion.createPlayer(...)` */
export interface DailymotionPlayerOptions {
  video: string
  player?: string
  params?: Record<string, string | number | boolean | undefined>
}

/** Global `window.dailymotion` namespace subset / Подмножество `window.dailymotion` */
export interface DailymotionNamespace {
  createPlayer(target: HTMLElement | string, options: DailymotionPlayerOptions): Promise<DailymotionPlayerInstance>
  events?: Record<string, string>
}

/** Browser window augmented with Dailymotion SDK globals / Окно браузера с глобальным объектом Dailymotion */
export interface DailymotionWindow extends Window {
  dailymotion?: DailymotionNamespace
}

/** Minimal Twitch Player SDK contract / Минимальный контракт Twitch Player SDK */
export interface TwitchPlayerInstance {
  play(): void
  pause(): void
  seek(seconds: number): void
  setVolume(volume: number): void
  getVolume(): number
  setMuted(muted: boolean): void
  getMuted(): boolean
  getCurrentTime(): number
  getDuration(): number
  isPaused(): boolean
  addEventListener(eventName: string, callback: () => void): void
  removeEventListener?(eventName: string, callback: () => void): void
}

/** Options passed to `new Twitch.Player(...)` / Опции конструктора `Twitch.Player` */
export interface TwitchPlayerOptions {
  width?: number | string
  height?: number | string
  video?: string
  channel?: string
  parent: string[]
  autoplay?: boolean
  muted?: boolean
  time?: string
  controls?: boolean
}

/** Global `window.Twitch` namespace subset / Подмножество `window.Twitch` */
export interface TwitchNamespace {
  Player: (new (element: HTMLElement | string, options: TwitchPlayerOptions) => TwitchPlayerInstance) & {
    READY?: string
    PLAY?: string
    PAUSE?: string
    PLAYING?: string
    ENDED?: string
    SEEK?: string
    OFFLINE?: string
    ONLINE?: string
    PLAYBACK_BLOCKED?: string
  }
}

/** Browser window augmented with Twitch SDK globals / Окно браузера с глобальным объектом Twitch */
export interface TwitchWindow extends Window {
  Twitch?: TwitchNamespace
}

/** Wistia event handler callback / Колбэк события Wistia */
export type WistiaEventCallback = (...argumentsList: unknown[]) => void

/** Minimal Wistia video handle contract / Минимальный контракт Wistia Player API */
export interface WistiaVideoHandle {
  play(): void
  pause(): void
  time(seconds?: number): number
  duration(): number
  volume(level?: number): number
  mute(): void
  unmute(): void
  isMuted?(): boolean
  playbackRate(rate?: number): number
  state(): string
  requestFullscreen(): void
  cancelFullscreen(): void
  bind(eventName: string, callback: WistiaEventCallback): void
  unbind(eventName: string, callback?: WistiaEventCallback): void
  remove(): void
}

/** Wistia async initialization queue entry / Элемент очереди инициализации Wistia `_wq` */
export interface WistiaQueueEntry {
  id: string
  options?: Record<string, string | number | boolean | undefined>
  onReady: (video: WistiaVideoHandle) => void
}

/** Browser window augmented with Wistia queue / Окно браузера с очередью Wistia `_wq` */
export interface WistiaWindow extends Window {
  _wq?: WistiaQueueEntry[]
}

/** VK VideoPlayer event callback / Колбэк события VK VideoPlayer */
export type VkEventCallback = (state?: Record<string, unknown>) => void

/** Minimal VK VideoPlayer JS API contract / Минимальный контракт VK VideoPlayer JS API */
export interface VkVideoPlayerInstance {
  play(): void
  pause(): void
  seek(seconds: number): void
  getCurrentTime(): number
  getDuration(): number
  getVolume(): number
  setVolume(volume: number): void
  mute(): void
  unmute(): void
  isMuted(): boolean
  getState(): string
  subscribe(eventName: string, callback: VkEventCallback): void
  unsubscribe?(eventName: string, callback?: VkEventCallback): void
  destroy?(): void
}

/** Global `window.VK` namespace subset / Подмножество `window.VK` */
export interface VkNamespace {
  VideoPlayer(iframeElement: HTMLIFrameElement): VkVideoPlayerInstance
}

/** Browser window augmented with VK globals / Окно браузера с глобальным объектом VK */
export interface VkWindow extends Window {
  VK?: VkNamespace
}

/** Kinescope event callback / Колбэк события Kinescope */
export type KinescopeEventCallback = (event: { data?: Record<string, unknown> }) => void

/** Minimal Kinescope iframe player contract / Минимальный контракт Kinescope IframePlayer */
export interface KinescopePlayerInstance {
  play(): Promise<void>
  pause(): Promise<void>
  stop(): Promise<void>
  seekTo(seconds: number): Promise<void>
  getCurrentTime(): Promise<number>
  getDuration(): Promise<number>
  setVolume(volume: number): Promise<void>
  getVolume(): Promise<number>
  mute(): Promise<void>
  unmute(): Promise<void>
  isMuted(): Promise<boolean>
  setPlaybackRate?(rate: number): Promise<void>
  getPlaybackRate?(): Promise<number>
  setLoop?(loop: boolean): Promise<void>
  setFullscreen(fullscreen: boolean): Promise<void>
  enablePictureInPicture?(): Promise<void>
  disablePictureInPicture?(): Promise<void>
  on(eventName: string, callback: KinescopeEventCallback): void
  off(eventName: string, callback?: KinescopeEventCallback): void
  destroy(): Promise<void>
}

/** Kinescope player factory / Фабрика плеера Kinescope */
export interface KinescopeFactory {
  create(
    elementId: string | HTMLElement,
    options: {
      url: string
      size?: { width?: number | string, height?: number | string }
      behaviour?: Record<string, string | number | boolean | undefined>
      ui?: Record<string, string | number | boolean | undefined>
    }
  ): Promise<KinescopePlayerInstance>
}

/** Global `window.Kinescope` namespace subset / Подмножество `window.Kinescope` */
export interface KinescopeNamespace {
  IframePlayer: KinescopeFactory
}

/** Browser window augmented with Kinescope globals / Окно браузера с глобальным объектом Kinescope */
export interface KinescopeWindow extends Window {
  Kinescope?: KinescopeNamespace
  onKinescopeIframeAPIReady?: () => void
}

/** Player.js callback signature / Сигнатура колбэка Player.js */
export type PlayerJsCallback = (data?: Record<string, unknown> | number | boolean) => void

/** Minimal Player.js instance contract (Bunny Stream) / Минимальный контракт Player.js */
export interface PlayerJsInstance {
  on(eventName: string, callback: PlayerJsCallback): void
  off(eventName: string, callback?: PlayerJsCallback): void
  play(): void
  pause(): void
  setCurrentTime(seconds: number): void
  getCurrentTime(callback: (seconds: number) => void): void
  getDuration(callback: (duration: number) => void): void
  setVolume(volume: number): void
  getVolume(callback: (volume: number) => void): void
  mute(): void
  unmute(): void
  getMuted(callback: (muted: boolean) => void): void
  setLoop(loop: boolean): void
}

/** Global `window.playerjs` namespace subset / Подмножество `window.playerjs` */
export interface PlayerJsNamespace {
  Player: new (iframeElement: HTMLIFrameElement) => PlayerJsInstance
}

/** Browser window augmented with Player.js globals / Окно браузера с глобальным объектом Player.js */
export interface PlayerJsWindow extends Window {
  playerjs?: PlayerJsNamespace
}

/** Minimal Cloudflare Stream SDK instance contract / Минимальный контракт Cloudflare Stream SDK */
export interface CloudflareStreamPlayerInstance {
  play(): Promise<void>
  pause(): void
  currentTime: number
  readonly duration: number
  volume: number
  muted: boolean
  playbackRate: number
  loop: boolean
  readonly paused: boolean
  readonly ended: boolean
  addEventListener(eventName: string, callback: EventListener): void
  removeEventListener(eventName: string, callback: EventListener): void
}

/** Browser window augmented with Cloudflare Stream SDK factory / Окно браузера с функцией Stream */
export interface CloudflareStreamWindow extends Window {
  Stream?: (iframeElement: HTMLIFrameElement) => CloudflareStreamPlayerInstance
}
