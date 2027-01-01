// md5:3f2da600d81d615d52688c9273dd45b9 true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Default empty capabilities for embed-only players. @keywords video embed capabilities default */
export declare const VIDEO_EMBED_ONLY_CAPABILITIES: VideoCapabilities;
/** Abstract base controller for all video players; provides a unified headless API for control checks, playback control, and safe embed fallback. @keywords video abstract controller player embed fallback */
export declare abstract class VideoAbstract {
    /** Initializes configuration, state, events, and source parsing. @keywords constructor init video config state events source */
    constructor(source: string, element?: HTMLElement, options?: VideoOptions, errorCenter?: ErrorCenterInstance);
    /** Checks whether programmatic playback control is available; if false, use embed fallback. @keywords control available capability embed fallback */
    isControl(): boolean;
    /** Checks whether the controller has been destroyed. @keywords destroyed lifecycle state */
    isDestroyed(): boolean;
    /** Checks whether playback has ended. @keywords ended playback state */
    isEnded(): boolean;
    /** Checks whether fullscreen mode is active. @keywords fullscreen state */
    isFullscreen(): boolean;
    /** Checks whether looping playback is enabled. @keywords loop repeat state */
    isLoop(): boolean;
    /** Checks whether the player is mounted into a DOM element. @keywords mounted dom state */
    isMounted(): boolean;
    /** Checks whether audio output is muted. @keywords muted audio state */
    isMuted(): boolean;
    /** Checks whether playback is paused or inactive. @keywords paused playback state */
    isPaused(): boolean;
    /** Checks whether playback is currently active. @keywords playing playback state */
    isPlaying(): boolean;
    /** Checks whether the player is initialized and ready. @keywords ready initialized state */
    isReady(): boolean;
    /** Checks whether the source URL was successfully parsed for this provider. @keywords valid source parsed provider */
    isValid(): boolean;
    /** Checks whether a specific player capability is supported. @keywords capability supported feature */
    hasCapability(capability: VideoCapabilityKey): boolean;
    /** Returns buffered end position in seconds. @keywords buffered position seconds */
    getBuffered(): number;
    /** Returns player control capabilities for this source. @keywords capabilities control feature flags */
    abstract getCapabilities(): VideoCapabilities;
    /** Returns the configuration manager instance. @keywords config manager options */
    getConfig(): VideoConfig;
    /** Returns current playback time in seconds. @keywords current time seconds playback */
    getCurrentTime(): number;
    /** Returns total media duration in seconds. @keywords duration length seconds */
    getDuration(): number;
    /** Returns the target DOM element bound to this controller. @keywords element dom target */
    getElement(): HTMLElement | undefined;
    /** Returns normalized safe HTML attributes for embedding this video. @keywords embed attributes html safe */
    getEmbedAttributes(options?: VideoEmbedOptions): Record<string, string | boolean | undefined>;
    /** Returns safe HTML embed markup (`<iframe>` or `<video>`) as fallback when control is unavailable or for SSR. @keywords embed code html iframe video fallback ssr */
    getEmbedCode(options?: VideoEmbedOptions): string;
    /** Returns full embed descriptor with tag, URL, attributes, and HTML. @keywords embed descriptor tag url attributes html */
    getEmbedDescriptor(options?: VideoEmbedOptions): VideoEmbedDescriptor;
    /** Returns the normalized embed or media URL for this video. @keywords embed url media normalized */
    abstract getEmbedUrl(): string;
    /** Returns the typed event emitter instance. @keywords events emitter typed */
    getEvents(): VideoEvents;
    /** Returns parsed source metadata when the source URL matched this provider. @keywords info source metadata parsed */
    getInfo(): VideoParsedSource | undefined;
    /** Returns current playback speed multiplier. @keywords playback rate speed multiplier */
    getPlaybackRate(): number;
    /** Returns configured poster URL or deterministic provider thumbnail URL when available. @keywords poster thumbnail url image */
    getPosterUrl(): string | undefined;
    /** Returns the canonical provider identifier. @keywords provider name identifier */
    abstract getProviderName(): VideoProviderName;
    /** Returns geographic regions associated with this provider. @keywords regions geography provider */
    getRegions(): readonly VideoRegion[];
    /** Returns the original normalized video source string. @keywords source url original normalized */
    getSource(): string;
    /** Returns an immutable snapshot of current playback state. @keywords state snapshot immutable playback */
    getState(): VideoStateSnapshot;
    /** Returns current lifecycle status. @keywords status lifecycle playback */
    getStatus(): VideoStatus;
    /** Returns the extracted video identifier when available. @keywords video id identifier extracted */
    getVideoId(): string | undefined;
    /** Returns normalized volume level in `[0, 1]`. @keywords volume level audio normalized */
    getVolume(): number;
    /** Moves the player to another DOM element and remounts if needed. @keywords set element move remount */
    setElement(element?: HTMLElement): Promise<void>;
    /** Enables or disables looping playback. @keywords set loop repeat playback */
    setLoop(loop: boolean): Promise<void>;
    /** Mutes or unmutes audio output. @keywords set muted audio */
    setMuted(muted: boolean): Promise<void>;
    /** Updates playback speed multiplier. @keywords set playback rate speed */
    setPlaybackRate(rate: number): Promise<void>;
    /** Updates normalized volume in `[0, 1]` without implicitly changing muted state. @keywords set volume audio normalized */
    setVolume(volume: number): Promise<void>;
    /** Destroys the player, clears timers, and releases DOM/SDK resources. @keywords destroy cleanup release resources */
    destroy(): Promise<void>;
    /** Exits fullscreen mode when supported. @keywords exit fullscreen */
    exitFullscreen(): Promise<void>;
    /** Exits Picture-in-Picture mode when supported. @keywords exit picture-in-picture pip */
    exitPictureInPicture(): Promise<void>;
    /** Mounts and initializes the player in the target element; deduplicates concurrent calls and discards stale async results after destroy. @keywords mount init dom async */
    mount(element?: HTMLElement): Promise<void>;
    /** Mutes audio output when supported. @keywords mute audio */
    mute(): Promise<void>;
    /** Unsubscribes a listener from a player event and returns the current instance. @keywords off unsubscribe event listener */
    off<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): this;
    /** Subscribes a listener to a player event and returns an unsubscribe function. @keywords on subscribe event listener */
    on<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void;
    /** Subscribes a one-time listener to a player event and returns an unsubscribe function. @keywords once one-time subscribe event listener */
    once<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void;
    /** Pauses playback when supported. @keywords pause playback */
    pause(): Promise<void>;
    /** Starts or resumes playback when supported. @keywords play resume playback */
    play(): Promise<void>;
    /** Requests fullscreen mode when supported. @keywords request fullscreen */
    requestFullscreen(): Promise<void>;
    /** Requests Picture-in-Picture mode when supported. @keywords request picture-in-picture pip */
    requestPictureInPicture(): Promise<void>;
    /** Seeks playback to the specified offset in seconds when supported. @keywords seek time position seconds */
    seek(seconds: number): Promise<void>;
    /** Stops playback and resets position to zero when supported. @keywords stop reset playback */
    stop(): Promise<void>;
    /** Pulls fresh playback state from the underlying player SDK when available. @keywords sync state refresh sdk */
    syncState(): Promise<VideoStateSnapshot>;
    /** Resolves poster URL synchronously via `getPosterUrl()` or asynchronously via official oEmbed endpoint in browsers; returns undefined when unavailable. @keywords fetch poster thumbnail url oembed async */
    fetchPosterUrl(): Promise<string | undefined>;
    /** Toggles between play and pause when supported. @keywords toggle play pause */
    toggle(): Promise<void>;
    /** Unmutes audio output when supported. @keywords unmute audio */
    unmute(): Promise<void>;
}