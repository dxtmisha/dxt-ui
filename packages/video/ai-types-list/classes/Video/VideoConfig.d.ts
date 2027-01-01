// md5:b62a0c74fa56d8f5f730a53c72790eb9 true
/** Stores and normalizes video controller configuration options. @keywords video config options settings */
export declare class VideoConfig {
    /** Creates a configuration instance with normalized initial options. @keywords constructor init options */
    constructor(initialOptions?: VideoOptions);
    /** Checks whether autoplay is enabled. @keywords autoplay check flag */
    isAutoplay(): boolean;
    /** Checks whether native player controls are enabled (defaults to `true`). @keywords controls visibility flag */
    isControls(): boolean;
    /** Checks whether looping playback is enabled. @keywords loop repeat flag */
    isLoop(): boolean;
    /** Checks whether audio starts muted. @keywords muted audio sound flag */
    isMuted(): boolean;
    /** Checks whether inline mobile playback is enabled (defaults to `true`). @keywords playsInline mobile inline playback */
    isPlaysInline(): boolean;
    /** Returns a defensive shallow copy of current video options. @keywords get options copy snapshot */
    get(): VideoOptions;
    /** Returns a defensive copy of embed markup options. @keywords embed markup options copy */
    getEmbed(): VideoEmbedOptions | undefined;
    /** Returns optional end playback offset in seconds. @keywords end time offset seconds */
    getEndTime(): number | undefined;
    /** Returns preferred UI language code. @keywords language locale code */
    getLanguage(): string | undefined;
    /** Returns normalized initial playback rate (defaults to `1`). @keywords playback rate speed */
    getPlaybackRate(): number;
    /** Returns poster image URL for direct video. @keywords poster thumbnail image url */
    getPoster(): string | undefined;
    /** Returns HTML5 preload attribute hint. @keywords preload html5 attribute */
    getPreload(): 'none' | 'metadata' | 'auto' | undefined;
    /** Returns explicit provider override identifier, if configured. @keywords provider override identifier */
    getProvider(): VideoProviderName | undefined;
    /** Returns a defensive copy of provider-specific options. @keywords provider options copy */
    getProviderOptions(): VideoProviderSpecificOptions | undefined;
    /** Returns optional start playback offset in seconds. @keywords start time offset seconds */
    getStartTime(): number | undefined;
    /** Returns normalized time polling interval in milliseconds. @keywords timeupdate interval polling milliseconds */
    getTimeUpdateIntervalMs(): number;
    /** Returns normalized initial volume in `[0, 1]` (defaults to `1`). @keywords volume audio level */
    getVolume(): number;
    /** Replaces all configuration options with normalized values. @keywords set options replace config */
    set(options?: VideoOptions): this;
    /** Updates autoplay flag. @keywords set autoplay flag */
    setAutoplay(autoplay: boolean): this;
    /** Updates controls visibility flag. @keywords set controls visibility flag */
    setControls(controls: boolean): this;
    /** Replaces embed markup options. @keywords set embed markup options */
    setEmbed(embed?: VideoEmbedOptions): this;
    /** Updates loop playback flag. @keywords set loop repeat flag */
    setLoop(loop: boolean): this;
    /** Updates muted audio flag. @keywords set muted audio flag */
    setMuted(muted: boolean): this;
    /** Updates playback rate clamped to `[0.1, 16]`. @keywords set playback rate speed */
    setPlaybackRate(playbackRate: number): this;
    /** Merges provider-specific options into configuration. @keywords set provider options merge */
    setProviderOptions(providerOptions?: VideoProviderSpecificOptions): this;
    /** Updates volume clamped to `[0, 1]`. @keywords set volume audio level */
    setVolume(volume: number): this;
    /** Partially merges new options into existing configuration. @keywords update patch partial options */
    update(partialOptions: Partial<VideoOptions>): this;
    /** Clears all configuration options back to defaults. @keywords reset defaults clear */
    reset(): this;
}