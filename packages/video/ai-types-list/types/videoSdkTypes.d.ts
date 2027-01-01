// md5:041b48a23176dc3c182b9a0763a5c33a true
/** Minimal YouTube IFrame API player contract. @keywords youtube iframe player api video */
export interface YouTubePlayerInstance {
    playVideo(): void;
    pauseVideo(): void;
    stopVideo(): void;
    seekTo(seconds: number, allowSeekAhead?: boolean): void;
    setVolume(volume: number): void;
    getVolume(): number;
    mute(): void;
    unMute(): void;
    isMuted(): boolean;
    setPlaybackRate(suggestedRate: number): void;
    getPlaybackRate(): number;
    setLoop(loopPlaylists: boolean): void;
    getCurrentTime(): number;
    getDuration(): number;
    getVideoLoadedFraction(): number;
    getPlayerState(): number;
    getIframe(): HTMLIFrameElement;
    destroy(): void;
}
/** Options for `new YT.Player(...)`. @keywords youtube player options config */
export interface YouTubePlayerOptions {
    videoId: string;
    width?: number | string;
    height?: number | string;
    host?: string;
    playerVars?: Record<string, string | number | undefined>;
    events?: {
        onReady?: (event: {
            target: YouTubePlayerInstance;
        }) => void;
        onStateChange?: (event: {
            data: number;
            target: YouTubePlayerInstance;
        }) => void;
        onPlaybackRateChange?: (event: {
            data: number;
            target: YouTubePlayerInstance;
        }) => void;
        onError?: (event: {
            data: number;
            target: YouTubePlayerInstance;
        }) => void;
    };
}
/** Subset of the global `window.YT` namespace. @keywords youtube namespace global yt */
export interface YouTubeNamespace {
    Player: new (element: HTMLElement | string, options: YouTubePlayerOptions) => YouTubePlayerInstance;
    PlayerState?: {
        UNSTARTED?: number;
        ENDED?: number;
        PLAYING?: number;
        PAUSED?: number;
        BUFFERING?: number;
        CUED?: number;
    };
}
/** Browser window augmented with YouTube API globals. @keywords youtube window global */
export interface YouTubeWindow extends Window {
    YT?: YouTubeNamespace;
    onYouTubeIframeAPIReady?: () => void;
}
export type VimeoEventCallback = (data?: Record<string, unknown>) => void;
/** Minimal Vimeo Player SDK contract. @keywords vimeo player sdk video */
export interface VimeoPlayerInstance {
    play(): Promise<void>;
    pause(): Promise<void>;
    unload(): Promise<void>;
    setCurrentTime(seconds: number): Promise<number>;
    getCurrentTime(): Promise<number>;
    getDuration(): Promise<number>;
    getVolume(): Promise<number>;
    setVolume(volume: number): Promise<number>;
    getMuted(): Promise<boolean>;
    setMuted(muted: boolean): Promise<boolean>;
    getPlaybackRate(): Promise<number>;
    setPlaybackRate(playbackRate: number): Promise<number>;
    getLoop(): Promise<boolean>;
    setLoop(loop: boolean): Promise<boolean>;
    requestFullscreen(): Promise<void>;
    exitFullscreen(): Promise<void>;
    requestPictureInPicture(): Promise<void>;
    exitPictureInPicture(): Promise<void>;
    ready(): Promise<void>;
    on(eventName: string, callback: VimeoEventCallback): void;
    off(eventName: string, callback?: VimeoEventCallback): void;
    destroy(): Promise<void>;
}
/** Options for `new Vimeo.Player(...)`. @keywords vimeo player options config */
export interface VimeoPlayerOptions {
    id?: number | string;
    url?: string;
    width?: number | string;
    height?: number | string;
    autoplay?: boolean;
    muted?: boolean;
    loop?: boolean;
    controls?: boolean;
    playsinline?: boolean;
    dnt?: boolean;
    title?: boolean;
    byline?: boolean;
    portrait?: boolean;
    background?: boolean;
    color?: string;
}
/** Subset of the global `window.Vimeo` namespace. @keywords vimeo namespace global */
export interface VimeoNamespace {
    Player: new (element: HTMLElement | HTMLIFrameElement | string, options?: VimeoPlayerOptions) => VimeoPlayerInstance;
}
/** Browser window augmented with Vimeo SDK globals. @keywords vimeo window global */
export interface VimeoWindow extends Window {
    Vimeo?: VimeoNamespace;
}
export type DailymotionEventCallback = (state?: Record<string, unknown>) => void;
/** Minimal Dailymotion Web SDK player contract. @keywords dailymotion player sdk video */
export interface DailymotionPlayerInstance {
    play(): void;
    pause(): void;
    seek(seconds: number): void;
    setVolume(volume: number): void;
    setMute(muted: boolean): void;
    setFullscreen(fullscreen: boolean): void;
    getState(): Promise<Record<string, unknown>>;
    on(eventName: string, callback: DailymotionEventCallback): void;
    off(eventName: string, callback?: DailymotionEventCallback): void;
    destroy(): void;
}
/** Options for `dailymotion.createPlayer(...)`. @keywords dailymotion player options config */
export interface DailymotionPlayerOptions {
    video: string;
    player?: string;
    params?: Record<string, string | number | boolean | undefined>;
}
/** Subset of the global `window.dailymotion` namespace. @keywords dailymotion namespace global */
export interface DailymotionNamespace {
    createPlayer(target: HTMLElement | string, options: DailymotionPlayerOptions): Promise<DailymotionPlayerInstance>;
    events?: Record<string, string>;
}
/** Browser window augmented with Dailymotion SDK globals. @keywords dailymotion window global */
export interface DailymotionWindow extends Window {
    dailymotion?: DailymotionNamespace;
}
/** Minimal Twitch Player SDK contract. @keywords twitch player sdk video */
export interface TwitchPlayerInstance {
    play(): void;
    pause(): void;
    seek(seconds: number): void;
    setVolume(volume: number): void;
    getVolume(): number;
    setMuted(muted: boolean): void;
    getMuted(): boolean;
    getCurrentTime(): number;
    getDuration(): number;
    isPaused(): boolean;
    addEventListener(eventName: string, callback: () => void): void;
    removeEventListener?(eventName: string, callback: () => void): void;
}
/** Options for `new Twitch.Player(...)`. @keywords twitch player options config */
export interface TwitchPlayerOptions {
    width?: number | string;
    height?: number | string;
    video?: string;
    channel?: string;
    parent: string[];
    autoplay?: boolean;
    muted?: boolean;
    time?: string;
    controls?: boolean;
}
/** Subset of the global `window.Twitch` namespace. @keywords twitch namespace global */
export interface TwitchNamespace {
    Player: (new (element: HTMLElement | string, options: TwitchPlayerOptions) => TwitchPlayerInstance) & {
        READY?: string;
        PLAY?: string;
        PAUSE?: string;
        PLAYING?: string;
        ENDED?: string;
        SEEK?: string;
        OFFLINE?: string;
        ONLINE?: string;
        PLAYBACK_BLOCKED?: string;
    };
}
/** Browser window augmented with Twitch SDK globals. @keywords twitch window global */
export interface TwitchWindow extends Window {
    Twitch?: TwitchNamespace;
}
export type WistiaEventCallback = (...argumentsList: unknown[]) => void;
/** Minimal Wistia video handle contract. @keywords wistia player api video */
export interface WistiaVideoHandle {
    play(): void;
    pause(): void;
    time(seconds?: number): number;
    duration(): number;
    volume(level?: number): number;
    mute(): void;
    unmute(): void;
    isMuted?(): boolean;
    playbackRate(rate?: number): number;
    state(): string;
    requestFullscreen(): void;
    cancelFullscreen(): void;
    bind(eventName: string, callback: WistiaEventCallback): void;
    unbind(eventName: string, callback?: WistiaEventCallback): void;
    remove(): void;
}
/** Wistia async initialization queue entry. @keywords wistia queue init _wq */
export interface WistiaQueueEntry {
    id: string;
    options?: Record<string, string | number | boolean | undefined>;
    onReady: (video: WistiaVideoHandle) => void;
}
/** Browser window augmented with Wistia queue. @keywords wistia window global _wq */
export interface WistiaWindow extends Window {
    _wq?: WistiaQueueEntry[];
}
export type VkEventCallback = (state?: Record<string, unknown>) => void;
/** Minimal VK VideoPlayer JS API contract. @keywords vk video player api */
export interface VkVideoPlayerInstance {
    play(): void;
    pause(): void;
    seek(seconds: number): void;
    getCurrentTime(): number;
    getDuration(): number;
    getVolume(): number;
    setVolume(volume: number): void;
    mute(): void;
    unmute(): void;
    isMuted(): boolean;
    getState(): string;
    on(eventName: string, callback: VkEventCallback): void;
    off?(eventName: string, callback?: VkEventCallback): void;
    destroy?(): void;
}
/** Subset of the global `window.VK` namespace. @keywords vk namespace global */
export interface VkNamespace {
    VideoPlayer(iframeElement: HTMLIFrameElement): VkVideoPlayerInstance;
}
/** Browser window augmented with VK globals. @keywords vk window global */
export interface VkWindow extends Window {
    VK?: VkNamespace;
}
export type KinescopeEventCallback = (event: {
    data?: Record<string, unknown>;
}) => void;
/** Minimal Kinescope iframe player contract. @keywords kinescope iframe player api */
export interface KinescopePlayerInstance {
    play(): Promise<void>;
    pause(): Promise<void>;
    stop(): Promise<void>;
    seekTo(seconds: number): Promise<void>;
    getCurrentTime(): Promise<number>;
    getDuration(): Promise<number>;
    setVolume(volume: number): Promise<void>;
    getVolume(): Promise<number>;
    mute(): Promise<void>;
    unmute(): Promise<void>;
    isMuted(): Promise<boolean>;
    setPlaybackRate?(rate: number): Promise<void>;
    getPlaybackRate?(): Promise<number>;
    setLoop?(loop: boolean): Promise<void>;
    setFullscreen(fullscreen: boolean): Promise<void>;
    enablePictureInPicture?(): Promise<void>;
    disablePictureInPicture?(): Promise<void>;
    on(eventName: string, callback: KinescopeEventCallback): void;
    off(eventName: string, callback?: KinescopeEventCallback): void;
    destroy(): Promise<void>;
}
/** Kinescope player factory. @keywords kinescope player factory create */
export interface KinescopeFactory {
    create(elementId: string | HTMLElement, options: {
        url: string;
        size?: {
            width?: number | string;
            height?: number | string;
        };
        behaviour?: Record<string, string | number | boolean | undefined>;
        ui?: Record<string, string | number | boolean | undefined>;
    }): Promise<KinescopePlayerInstance>;
}
/** Subset of the global `window.Kinescope` namespace. @keywords kinescope namespace global */
export interface KinescopeNamespace {
    IframePlayer: KinescopeFactory;
}
/** Browser window augmented with Kinescope globals. @keywords kinescope window global */
export interface KinescopeWindow extends Window {
    Kinescope?: KinescopeNamespace;
    onKinescopeIframeAPIReady?: () => void;
}
export type PlayerJsCallback = (data?: Record<string, unknown> | number | boolean) => void;
/** Minimal Player.js instance contract for Bunny Stream. @keywords playerjs bunny stream video */
export interface PlayerJsInstance {
    on(eventName: string, callback: PlayerJsCallback): void;
    off(eventName: string, callback?: PlayerJsCallback): void;
    play(): void;
    pause(): void;
    setCurrentTime(seconds: number): void;
    getCurrentTime(callback: (seconds: number) => void): void;
    getDuration(callback: (duration: number) => void): void;
    setVolume(volume: number): void;
    getVolume(callback: (volume: number) => void): void;
    mute(): void;
    unmute(): void;
    getMuted(callback: (muted: boolean) => void): void;
    setLoop(loop: boolean): void;
}
/** Subset of the global `window.playerjs` namespace. @keywords playerjs namespace global */
export interface PlayerJsNamespace {
    Player: new (iframeElement: HTMLIFrameElement) => PlayerJsInstance;
}
/** Browser window augmented with Player.js globals. @keywords playerjs window global */
export interface PlayerJsWindow extends Window {
    playerjs?: PlayerJsNamespace;
}
/** Minimal Cloudflare Stream SDK instance contract. @keywords cloudflare stream player sdk video */
export interface CloudflareStreamPlayerInstance {
    play(): Promise<void>;
    pause(): void;
    currentTime: number;
    readonly duration: number;
    volume: number;
    muted: boolean;
    playbackRate: number;
    loop: boolean;
    readonly paused: boolean;
    readonly ended: boolean;
    addEventListener(eventName: string, callback: EventListener): void;
    removeEventListener(eventName: string, callback: EventListener): void;
}
/** Browser window augmented with Cloudflare Stream SDK factory. @keywords cloudflare stream window global */
export interface CloudflareStreamWindow extends Window {
    Stream?: (iframeElement: HTMLIFrameElement) => CloudflareStreamPlayerInstance;
}