// md5:13bfe0d98442f0cd46a1a1c8e9316669 true
/** Playback lifecycle status. @keywords video status lifecycle idle loading ready playing paused buffering ended error */
export type VideoStatus = 'idle' | 'loading' | 'ready' | 'playing' | 'paused' | 'buffering' | 'ended' | 'error';
/** Built-in video provider identifiers. @keywords video provider builtin youtube vimeo twitch vk rutube bilibili */
export type VideoBuiltinProviderName = 'direct' | 'youtube' | 'vimeo' | 'dailymotion' | 'twitch' | 'wistia' | 'tiktok' | 'bunny-stream' | 'cloudflare-stream' | 'vk' | 'rutube' | 'kinescope' | 'ok' | 'dzen' | 'bilibili' | 'youku' | 'tencent' | 'douyin' | 'iqiyi' | 'facebook' | 'loom';
/** Video provider identifier, built-in or custom. @keywords video provider name custom */
export type VideoProviderName = VideoBuiltinProviderName | (string & {});
/** Provider popularity region. @keywords video region global europe russia china vietnam */
export type VideoRegion = 'global' | 'america' | 'europe' | 'russia' | 'china' | 'vietnam';
/** Video media kind. @keywords video media type live clip short direct */
export type VideoMediaType = 'video' | 'live' | 'clip' | 'short' | 'direct';
/** Supported player capability keys. @keywords video capability control seek fullscreen pictureInPicture hideControls */
export type VideoCapabilityKey = 'control' | 'play' | 'pause' | 'stop' | 'seek' | 'volume' | 'mute' | 'playbackRate' | 'loop' | 'fullscreen' | 'pictureInPicture' | 'hideControls';
/** Player control capabilities. @keywords video capabilities control play pause stop seek volume mute playbackRate loop fullscreen pictureInPicture hideControls */
export interface VideoCapabilities {
    /** Programmatic control API availability. */
    readonly control: boolean;
    /** play() support. */
    readonly play: boolean;
    /** pause() support. */
    readonly pause: boolean;
    /** stop() support. */
    readonly stop: boolean;
    /** seek() support. */
    readonly seek: boolean;
    /** setVolume() support. */
    readonly volume: boolean;
    /** mute()/unmute()/setMuted() support. */
    readonly mute: boolean;
    /** setPlaybackRate() support. */
    readonly playbackRate: boolean;
    /** setLoop() support. */
    readonly loop: boolean;
    /** Fullscreen control support. */
    readonly fullscreen: boolean;
    /** Picture-in-Picture control support. */
    readonly pictureInPicture: boolean;
    /** Native controls can be hidden for custom UI overlays. */
    readonly hideControls: boolean;
}
/** Readonly snapshot of playback state. @keywords video state snapshot status ready currentTime duration buffered volume muted playbackRate fullscreen error */
export interface VideoStateSnapshot {
    /** Current lifecycle status. */
    readonly status: VideoStatus;
    /** Player initialized and ready. */
    readonly ready: boolean;
    /** Current playback time in seconds. */
    readonly currentTime: number;
    /** Total media duration in seconds. */
    readonly duration: number;
    /** Buffered end position in seconds. */
    readonly buffered: number;
    /** Normalized volume in [0, 1]. */
    readonly volume: number;
    /** Audio muted. */
    readonly muted: boolean;
    /** Playback speed multiplier. */
    readonly playbackRate: number;
    /** Looping enabled. */
    readonly loop: boolean;
    /** Fullscreen mode active. */
    readonly fullscreen: boolean;
    /** Last playback error, if any. */
    readonly error?: unknown;
}
/** Metadata parsed from a video source URL. @keywords video parsed source provider videoId url metadata startTime mediaType */
export interface VideoParsedSource {
    /** Provider identifier. */
    readonly provider: VideoProviderName;
    /** Primary video identifier. */
    readonly videoId: string;
    /** Original normalized source URL. */
    readonly sourceUrl: string;
    /** Access hash token (e.g. Vimeo, VK). */
    readonly hash?: string;
    /** Owner identifier (e.g. VK oid). */
    readonly ownerId?: string;
    /** Channel slug (e.g. Twitch). */
    readonly channel?: string;
    /** Clip slug (e.g. Twitch). */
    readonly clip?: string;
    /** Library identifier (e.g. Bunny Stream). */
    readonly libraryId?: string;
    /** Customer subdomain code (e.g. Cloudflare Stream). */
    readonly customerCode?: string;
    /** Playlist identifier (e.g. YouTube). */
    readonly playlistId?: string;
    /** Part/page number (e.g. Bilibili). */
    readonly page?: number;
    /** Content chunk identifier (e.g. Bilibili cid). */
    readonly contentId?: string;
    /** Television asset identifier (e.g. iQIYI tvId). */
    readonly tvId?: string;
    /** Player configuration identifier (e.g. Dailymotion). */
    readonly playerId?: string;
    /** Parsed start offset in seconds. */
    readonly startTime?: number;
    /** Detected media kind. */
    readonly mediaType?: VideoMediaType;
    /** Extra provider-specific string metadata. */
    readonly metadata?: Readonly<Record<string, string>>;
}
/** Options controlling embed HTML and iframe/video attributes. @keywords video embed options width height title className style allow fullscreen loading sandbox attributes */
export interface VideoEmbedOptions {
    /** Element width attribute. */
    width?: number | string;
    /** Element height attribute. */
    height?: number | string;
    /** Accessible title attribute. */
    title?: string;
    /** CSS class name. */
    className?: string;
    /** Inline style string. */
    style?: string;
    /** Iframe allow permissions list. */
    allow?: string;
    /** Allow fullscreen mode. */
    allowFullscreen?: boolean;
    /** Iframe loading mode. */
    loading?: 'lazy' | 'eager';
    /** Referrer policy attribute. */
    referrerPolicy?: string;
    /** Iframe sandbox attribute. */
    sandbox?: string;
    /** Additional safe HTML attributes. */
    attributes?: Record<string, string | number | boolean | undefined>;
}
/** Complete embed descriptor for fallback or SSR insertion. @keywords video embed descriptor iframe video tag url attributes html */
export interface VideoEmbedDescriptor {
    /** HTML element tag name. */
    readonly tag: 'iframe' | 'video';
    /** Resolved embed or media URL. */
    readonly url: string;
    /** Resolved HTML attributes. */
    readonly attributes: Readonly<Record<string, string | boolean | undefined>>;
    /** Safe serialized HTML markup. */
    readonly html: string;
}
/** YouTube-specific configuration. @keywords youtube options noCookie related modestBranding origin playlist query */
export interface VideoYouTubeOptions {
    /** Use youtube-nocookie.com privacy-enhanced domain. */
    noCookie?: boolean;
    /** Show related videos from the same channel only. */
    related?: boolean;
    /** Minimal branding flag. */
    modestBranding?: boolean;
    /** Host origin parameter for IFrame API. */
    origin?: string;
    /** Playlist identifier override. */
    playlist?: string;
    /** Additional URL query parameters. */
    query?: Record<string, string | number | boolean | undefined>;
}
/** Vimeo-specific configuration. @keywords vimeo options dnt color title byline portrait background query */
export interface VideoVimeoOptions {
    /** Do Not Track privacy flag. */
    dnt?: boolean;
    /** Accent hex color without #. */
    color?: string;
    /** Show video title. */
    title?: boolean;
    /** Show author byline. */
    byline?: boolean;
    /** Show author portrait. */
    portrait?: boolean;
    /** Background silent loop mode. */
    background?: boolean;
    /** Additional URL query parameters. */
    query?: Record<string, string | number | boolean | undefined>;
}
/** Dailymotion-specific configuration. @keywords dailymotion options playerId query */
export interface VideoDailymotionOptions {
    /** Dailymotion Studio Player ID enabling Web SDK control. */
    playerId?: string;
    /** Additional URL query parameters. */
    query?: Record<string, string | number | boolean | undefined>;
}
/** Twitch-specific configuration. @keywords twitch options parent query */
export interface VideoTwitchOptions {
    /** Allowed parent hostnames for Twitch embed. */
    parent?: string[];
    /** Additional URL query parameters. */
    query?: Record<string, string | number | boolean | undefined>;
}
/** VK Video-specific configuration. @keywords vk video options hd hash query */
export interface VideoVkOptions {
    /** Maximum quality hint (1..4). */
    hd?: number;
    /** Access hash token. */
    hash?: string;
    /** Additional URL query parameters. */
    query?: Record<string, string | number | boolean | undefined>;
}
/** Rutube-specific configuration. @keywords rutube options privateToken stopTime skinColor query */
export interface VideoRutubeOptions {
    /** Private video token (p parameter). */
    privateToken?: string;
    /** End stop time in seconds. */
    stopTime?: number;
    /** Accent hex color without #. */
    skinColor?: string;
    /** Additional URL query parameters. */
    query?: Record<string, string | number | boolean | undefined>;
}
/** Bilibili-specific configuration. @keywords bilibili options danmaku highQuality query */
export interface VideoBilibiliOptions {
    /** Enable or disable danmaku comments. */
    danmaku?: boolean;
    /** Request high quality stream. */
    highQuality?: boolean;
    /** Additional URL query parameters. */
    query?: Record<string, string | number | boolean | undefined>;
}
/** Douyin-specific configuration. @keywords douyin options query */
export interface VideoDouyinOptions {
    /** Additional URL query parameters. */
    query?: Record<string, string | number | boolean | undefined>;
}
/** iQIYI-specific configuration. @keywords iqiyi options accessToken tvId international query */
export interface VideoIqiyiOptions {
    /** Optional access token. */
    accessToken?: string;
    /** Optional television asset ID. */
    tvId?: string;
    /** International player flag. */
    international?: boolean;
    /** Additional URL query parameters. */
    query?: Record<string, string | number | boolean | undefined>;
}
/** Facebook Video-specific configuration. @keywords facebook video options showText appId query */
export interface VideoFacebookOptions {
    /** Include post text around the video. */
    showText?: boolean;
    /** Optional Meta App ID. */
    appId?: string;
    /** Additional URL query parameters. */
    query?: Record<string, string | number | boolean | undefined>;
}
/** Direct HTML5 video configuration. @keywords direct html5 video options mimeType crossOrigin pictureInPicture remotePlayback controlsList */
export interface VideoDirectOptions {
    /** MIME type hint for source. */
    mimeType?: string;
    /** CORS crossorigin attribute. */
    crossOrigin?: 'anonymous' | 'use-credentials';
    /** Disable Picture-in-Picture. */
    disablePictureInPicture?: boolean;
    /** Disable remote playback. */
    disableRemotePlayback?: boolean;
    /** Controls list tokens. */
    controlsList?: string;
}
/** Aggregated provider-specific options. @keywords video provider options youtube vimeo dailymotion twitch vk rutube bilibili douyin iqiyi facebook direct */
export interface VideoProviderSpecificOptions {
    /** YouTube options. */
    youTube?: VideoYouTubeOptions;
    /** Vimeo options. */
    vimeo?: VideoVimeoOptions;
    /** Dailymotion options. */
    dailymotion?: VideoDailymotionOptions;
    /** Twitch options. */
    twitch?: VideoTwitchOptions;
    /** VK Video options. */
    vk?: VideoVkOptions;
    /** Rutube options. */
    rutube?: VideoRutubeOptions;
    /** Bilibili options. */
    bilibili?: VideoBilibiliOptions;
    /** Douyin options. */
    douyin?: VideoDouyinOptions;
    /** iQIYI options. */
    iqiyi?: VideoIqiyiOptions;
    /** Facebook Video options. */
    facebook?: VideoFacebookOptions;
    /** Direct HTML5 options. */
    direct?: VideoDirectOptions;
}
/** General options for initializing any video controller. @keywords video options provider autoplay muted loop controls playsInline volume playbackRate startTime endTime preload poster language embed providerOptions timeUpdateIntervalMs */
export interface VideoOptions {
    /** Explicit provider identifier overriding URL auto-detection. */
    provider?: VideoProviderName;
    /** Start playback automatically when ready. */
    autoplay?: boolean;
    /** Start muted. */
    muted?: boolean;
    /** Loop playback. */
    loop?: boolean;
    /** Show native player controls. */
    controls?: boolean;
    /** Play inline on mobile browsers. */
    playsInline?: boolean;
    /** Initial volume in [0, 1]. */
    volume?: number;
    /** Initial playback rate multiplier. */
    playbackRate?: number;
    /** Start playback offset in seconds. */
    startTime?: number;
    /** Optional end time in seconds. */
    endTime?: number;
    /** Preload hint for direct HTML5 video. */
    preload?: 'none' | 'metadata' | 'auto';
    /** Poster image URL for direct HTML5 video. */
    poster?: string;
    /** Preferred player UI language code. */
    language?: string;
    /** Embed markup and attribute options. */
    embed?: VideoEmbedOptions;
    /** Provider-specific configuration blocks. */
    providerOptions?: VideoProviderSpecificOptions;
    /** Polling interval in milliseconds for APIs without native timeupdate events. */
    timeUpdateIntervalMs?: number;
}
/** Map of typed player events and payloads. @keywords video event map ready play pause stop ended buffering timeupdate durationchange volumechange mutechange ratechange seeked statechange fullscreenchange error destroy */
export interface VideoEventMap {
    /** Player ready. */
    ready: {
        readonly state: VideoStateSnapshot;
    };
    /** Playback started. */
    play: {
        readonly currentTime: number;
    };
    /** Playback paused. */
    pause: {
        readonly currentTime: number;
    };
    /** Playback stopped and reset. */
    stop: {
        readonly currentTime: number;
    };
    /** Playback finished. */
    ended: {
        readonly currentTime: number;
    };
    /** Buffering state changed. */
    buffering: {
        readonly active: boolean;
    };
    /** Playback progress updated. */
    timeupdate: {
        readonly currentTime: number;
        readonly duration: number;
        readonly buffered: number;
    };
    /** Total duration changed. */
    durationchange: {
        readonly duration: number;
    };
    /** Volume changed. */
    volumechange: {
        readonly volume: number;
        readonly muted: boolean;
    };
    /** Mute state changed. */
    mutechange: {
        readonly muted: boolean;
    };
    /** Playback rate changed. */
    ratechange: {
        readonly playbackRate: number;
    };
    /** Seeking completed. */
    seeked: {
        readonly currentTime: number;
    };
    /** Lifecycle status changed. */
    statechange: {
        readonly status: VideoStatus;
        readonly previousStatus: VideoStatus;
    };
    /** Fullscreen mode changed. */
    fullscreenchange: {
        readonly fullscreen: boolean;
    };
    /** Error occurred. */
    error: {
        readonly error: unknown;
        readonly code: string;
    };
    /** Controller destroyed. */
    destroy: undefined;
}
/** Supported video event name. @keywords video event name keyof */
export type VideoEventName = keyof VideoEventMap;
/** Typed event listener callback. @keywords video event listener callback handler */
export type VideoEventListener<TName extends VideoEventName = VideoEventName> = (payload: VideoEventMap[TName]) => void;
/** Constructor signature for concrete video provider classes. @keywords video provider constructor canHandleUrl parseUrl class */
export interface VideoProviderConstructor {
    new (source: string, element?: HTMLElement, options?: VideoOptions, errorCenter?: ErrorCenterInstance): VideoAbstract;
    /** Checks whether the class supports the given source URL. */
    canHandleUrl(source: string): boolean;
    /** Parses the source URL into provider metadata. */
    parseUrl(source: string): VideoParsedSource | undefined;
}
/** Registry entry describing a video provider. @keywords video provider registration name regions priority canHandle parse create */
export interface VideoProviderRegistration {
    /** Unique canonical provider name. */
    readonly name: VideoProviderName;
    /** Regions where this provider is popular. */
    readonly regions: readonly VideoRegion[];
    /** Detection priority (higher wins). */
    readonly priority: number;
    /** Checks whether provider handles the given URL. */
    readonly canHandle: (source: string) => boolean;
    /** Parses URL into structured metadata. */
    readonly parse: (source: string) => VideoParsedSource | undefined;
    /** Instantiates the provider controller. */
    readonly create: (source: string, element?: HTMLElement, options?: VideoOptions, errorCenter?: ErrorCenterInstance) => VideoAbstract;
}
/** Dictionary of provider registrations keyed by name. @keywords video provider map registry dictionary */
export type VideoProviderMap = Record<string, VideoProviderRegistration>;
/** Result of automatic provider detection. @keywords video provider match detection name registration parsed */
export interface VideoProviderMatch {
    /** Matched provider identifier. */
    readonly name: VideoProviderName;
    /** Matched registration descriptor. */
    readonly registration: VideoProviderRegistration;
    /** Parsed source metadata. */
    readonly parsed: VideoParsedSource;
}