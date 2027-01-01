// md5:19f9a15746d3003c6575b1a40c87bba2 true
export declare class Video {
    /** Creates a facade resolving a controller from a URL or wrapping an existing `VideoAbstract` instance. @keywords video facade constructor source controller */
    constructor(source: string | VideoAbstract, element?: HTMLElement, options?: VideoOptions, errorCenter?: ErrorCenterInstance);
    /** Checks whether programmatic control API is available for the active source. @keywords control api available capability */
    isControl(): boolean;
    /** Checks whether playback has ended. @keywords ended playback complete state */
    isEnded(): boolean;
    /** Checks whether fullscreen mode is active. @keywords fullscreen state active */
    isFullscreen(): boolean;
    /** Checks whether looping playback is enabled. @keywords loop repeat state */
    isLoop(): boolean;
    /** Checks whether the active player is mounted. @keywords mounted player dom state */
    isMounted(): boolean;
    /** Checks whether audio output is muted. @keywords muted audio state */
    isMuted(): boolean;
    /** Checks whether playback is paused or inactive. @keywords paused state playback */
    isPaused(): boolean;
    /** Checks whether playback is active. @keywords playing state playback */
    isPlaying(): boolean;
    /** Checks whether the active player is ready. @keywords ready player state */
    isReady(): boolean;
    /** Checks whether the active player was resolved and parsed successfully. @keywords valid parsed resolved source */
    isValid(): boolean;
    /** Checks whether a specific capability is supported. @keywords capability support feature check */
    hasCapability(capability: VideoCapabilityKey): boolean;
    /** Returns buffered position in seconds. @keywords buffered position seconds */
    getBuffered(): number;
    /** Returns player capability flags; all `false` when unresolved. @keywords capabilities flags player features */
    getCapabilities(): VideoCapabilities;
    /** Returns current playback time in seconds. @keywords current time playback seconds */
    getCurrentTime(): number;
    /** Returns total media duration in seconds. @keywords duration total media seconds */
    getDuration(): number;
    /** Returns safe HTML embed attributes for the active video. @keywords embed attributes html safe */
    getEmbedAttributes(options?: VideoEmbedOptions): Record<string, string | boolean | undefined>;
    /** Returns safe HTML embed code (`<iframe>` or `<video>`); use when `isControl()` is `false` or for SSR. @keywords embed code html iframe video ssr */
    getEmbedCode(options?: VideoEmbedOptions): string;
    /** Returns the full embed descriptor (`tag`, `url`, `attributes`, `html`). @keywords embed descriptor metadata attributes */
    getEmbedDescriptor(options?: VideoEmbedOptions): VideoEmbedDescriptor | undefined;
    /** Returns the normalized embed or media URL. @keywords embed url media source */
    getEmbedUrl(): string;
    /** Returns parsed source metadata. @keywords parsed info metadata source */
    getInfo(): VideoParsedSource | undefined;
    /** Returns current playback speed multiplier. @keywords playback rate speed multiplier */
    getPlaybackRate(): number;
    /** Returns the underlying `VideoAbstract` controller instance. @keywords player controller instance abstract */
    getPlayer(): VideoAbstract | undefined;
    /** Returns the configured poster URL or a deterministic provider thumbnail URL. @keywords poster thumbnail image url */
    getPosterUrl(): string | undefined;
    /** Returns the resolved provider identifier. @keywords provider name identifier */
    getProviderName(): VideoProviderName | undefined;
    /** Returns regions associated with the active provider. @keywords regions provider popularity */
    getRegions(): readonly VideoRegion[];
    /** Returns the original source string. @keywords source original url string */
    getSource(): string;
    /** Returns current playback state snapshot. @keywords state snapshot playback */
    getState(): VideoStateSnapshot | undefined;
    /** Returns current lifecycle status. @keywords status lifecycle playback */
    getStatus(): VideoStatus;
    /** Returns extracted video identifier. @keywords video id identifier */
    getVideoId(): string | undefined;
    /** Returns normalized volume level in `[0, 1]`. @keywords volume level audio state */
    getVolume(): number;
    /** Updates target DOM element and remounts the active player. @keywords set element dom remount */
    setElement(element?: HTMLElement): Promise<void>;
    /** Sets loop playback flag. @keywords set loop repeat */
    setLoop(loop: boolean): Promise<void>;
    /** Sets mute state. @keywords set muted audio */
    setMuted(muted: boolean): Promise<void>;
    /** Sets playback speed multiplier. @keywords set playback rate speed */
    setPlaybackRate(rate: number): Promise<void>;
    /** Switches source, re-binds persisted listeners, and remounts if previously mounted. @keywords set source switch provider remount */
    setSource(source: string | VideoAbstract, options?: VideoOptions): Promise<this>;
    /** Sets normalized volume level in `[0, 1]`. @keywords set volume audio level */
    setVolume(volume: number): Promise<void>;
    /** Destroys the active player and clears persisted listeners. @keywords destroy cleanup listeners player */
    destroy(): Promise<void>;
    /** Exits fullscreen mode. @keywords exit fullscreen */
    exitFullscreen(): Promise<void>;
    /** Exits Picture-in-Picture mode. @keywords exit picture-in-picture pip */
    exitPictureInPicture(): Promise<void>;
    /** Resolves a poster/thumbnail URL synchronously or asynchronously via oEmbed. @keywords fetch poster thumbnail oembed */
    fetchPosterUrl(): Promise<string | undefined>;
    /** Mounts the active player into the target DOM element. @keywords mount player dom element */
    mount(element?: HTMLElement): Promise<void>;
    /** Mutes audio output. @keywords mute audio */
    mute(): Promise<void>;
    /** Unsubscribes a listener from persisted list and active player. @keywords off unsubscribe listener event */
    off<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): this;
    /** Subscribes a listener that persists across `setSource()` switches. @keywords on subscribe listener persist event */
    on<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void;
    /** Subscribes a one-time listener on the active player. @keywords once listener one-time event */
    once<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void;
    /** Pauses playback. @keywords pause playback control */
    pause(): Promise<void>;
    /** Starts or resumes playback. @keywords play resume playback control */
    play(): Promise<void>;
    /** Requests fullscreen mode. @keywords request fullscreen */
    requestFullscreen(): Promise<void>;
    /** Requests Picture-in-Picture mode. @keywords request picture-in-picture pip */
    requestPictureInPicture(): Promise<void>;
    /** Seeks playback to specified offset in seconds. @keywords seek offset seconds playback */
    seek(seconds: number): Promise<void>;
    /** Stops playback. @keywords stop playback control */
    stop(): Promise<void>;
    /** Synchronizes playback state from the active player SDK. @keywords sync state snapshot sdk */
    syncState(): Promise<VideoStateSnapshot | undefined>;
    /** Toggles play/pause state. @keywords toggle play pause */
    toggle(): Promise<void>;
    /** Unmutes audio output. @keywords unmute audio */
    unmute(): Promise<void>;
}