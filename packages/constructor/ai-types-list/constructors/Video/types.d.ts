// md5:801815153cb6d70f8dd6ebcee15cc491 true
import type { ComputedRef, Ref } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';
import type { VideoCapabilities, VideoEmbedDescriptor, VideoEmbedOptions, VideoEventMap, VideoParsedSource, VideoProviderName, VideoStatus } from '@dxtmisha/video';
/** Component includes required for Video. @keywords video components dependencies */
export type VideoComponents = ButtonComponentInclude & IconComponentInclude & ImageComponentInclude & MenuComponentInclude & ProgressComponentInclude & SliderComponentInclude;
/** Video event map. @keywords video events emits */
export type VideoEmits = {
    /** Player ready event. @keywords video ready event */
    ready: [payload: VideoEventMap['ready']];
    /** Playback started event. @keywords video play event */
    play: [payload: VideoEventMap['play']];
    /** Playback paused event. @keywords video pause event */
    pause: [payload: VideoEventMap['pause']];
    /** Playback stopped event. @keywords video stop event */
    stop: [payload: VideoEventMap['stop']];
    /** Playback ended event. @keywords video ended event */
    ended: [payload: VideoEventMap['ended']];
    /** Buffering state changed event. @keywords video buffering event */
    buffering: [payload: VideoEventMap['buffering']];
    /** Time progress updated event. @keywords video timeupdate event */
    timeupdate: [payload: VideoEventMap['timeupdate']];
    /** Duration changed event. @keywords video durationchange event */
    durationchange: [payload: VideoEventMap['durationchange']];
    /** Volume changed event. @keywords video volumechange event */
    volumechange: [payload: VideoEventMap['volumechange']];
    /** Mute state changed event. @keywords video mutechange event */
    mutechange: [payload: VideoEventMap['mutechange']];
    /** Playback rate changed event. @keywords video ratechange event */
    ratechange: [payload: VideoEventMap['ratechange']];
    /** Seek completed event. @keywords video seeked event */
    seeked: [payload: VideoEventMap['seeked']];
    /** Lifecycle status changed event. @keywords video statechange event */
    statechange: [payload: VideoEventMap['statechange']];
    /** Fullscreen mode changed event. @keywords video fullscreenchange event */
    fullscreenchange: [payload: VideoEventMap['fullscreenchange']];
    /** Error event. @keywords video error event */
    error: [payload: VideoEventMap['error']];
} & ModelEmitsLoop & ModelEmitsMuted & ModelEmitsPlaying & ModelEmitsTime & ModelEmitsVolume;
/** Public exposed API of Video. @keywords video expose api controls */
export interface VideoExpose {
    /** Current playback lifecycle status. @keywords video status */
    readonly status: Ref<VideoStatus>;
    /** Whether player is ready. @keywords video ready */
    readonly isReady: ComputedRef<boolean>;
    /** Whether programmatic control API is available. @keywords video control */
    readonly isControl: Ref<boolean>;
    /** Whether playback is active. @keywords video playing */
    readonly isPlaying: ComputedRef<boolean>;
    /** Current playback time in seconds. @keywords video time */
    readonly currentTime: Ref<number>;
    /** Total media duration in seconds. @keywords video duration */
    readonly duration: Ref<number>;
    /** Buffered end position in seconds. @keywords video buffered */
    readonly buffered: Ref<number>;
    /** Current volume in [0, 1]. @keywords video volume */
    readonly volume: Ref<number>;
    /** Whether audio is muted. @keywords video muted */
    readonly muted: Ref<boolean>;
    /** Current playback speed multiplier. @keywords video playback rate */
    readonly playbackRate: Ref<number>;
    /** Whether looping is enabled. @keywords video loop */
    readonly loop: Ref<boolean>;
    /** Whether fullscreen mode is active. @keywords video fullscreen */
    readonly fullscreen: Ref<boolean>;
    /** Resolved provider identifier. @keywords video provider */
    readonly provider: Ref<VideoProviderName | undefined>;
    /** Parsed source metadata. @keywords video source info */
    readonly info: Ref<VideoParsedSource | undefined>;
    /** Supported player capabilities. @keywords video capabilities */
    readonly capabilities: Ref<VideoCapabilities>;
    /** Starts playback. @keywords video play start */
    play(): Promise<void>;
    /** Pauses playback. @keywords video pause */
    pause(): Promise<void>;
    /** Stops playback. @keywords video stop */
    stop(): Promise<void>;
    /** Toggles play/pause. @keywords video toggle play pause */
    toggle(): Promise<void>;
    /** Seeks playback to seconds. @keywords video seek */
    seek(seconds: number): Promise<void>;
    /** Sets volume in [0, 1]. @keywords video set volume */
    setVolume(volume: number): Promise<void>;
    /** Mutes audio. @keywords video mute */
    mute(): Promise<void>;
    /** Unmutes audio. @keywords video unmute */
    unmute(): Promise<void>;
    /** Sets muted flag. @keywords video set muted */
    setMuted(muted: boolean): Promise<void>;
    /** Sets playback speed multiplier. @keywords video set playback rate */
    setPlaybackRate(rate: number): Promise<void>;
    /** Sets loop flag. @keywords video set loop */
    setLoop(loop: boolean): Promise<void>;
    /** Requests fullscreen mode. @keywords video request fullscreen */
    requestFullscreen(): Promise<void>;
    /** Exits fullscreen mode. @keywords video exit fullscreen */
    exitFullscreen(): Promise<void>;
    /** Requests Picture-in-Picture mode. @keywords video request pip */
    requestPictureInPicture(): Promise<void>;
    /** Exits Picture-in-Picture mode. @keywords video exit pip */
    exitPictureInPicture(): Promise<void>;
    /** Reloads video source. @keywords video reload */
    reload(): Promise<void>;
    /** Returns safe embed HTML code. @keywords video embed code html */
    getEmbedCode(options?: VideoEmbedOptions): string;
    /** Returns embed descriptor object. @keywords video embed descriptor */
    getEmbedDescriptor(options?: VideoEmbedOptions): VideoEmbedDescriptor | undefined;
}
/** Video slot definitions. @keywords video slots */
export interface VideoSlots {
    /** Default slot rendered over stage. @keywords video default slot */
    default?(props: VideoSlotData): any;
    /** Custom preview poster slot. @keywords video poster slot */
    poster?(props: VideoSlotData): any;
    /** Custom controls bar slot. @keywords video controls slot */
    controls?(props: VideoSlotData): any;
    /** Custom persistent overlay slot. @keywords video overlay slot */
    overlay?(props: VideoSlotData): any;
    /** Custom loading state slot. @keywords video loading slot */
    loading?(props: VideoSlotData): any;
    /** Custom error state slot. @keywords video error slot */
    error?(props: VideoSlotData): any;
    /** Custom empty state slot. @keywords video empty slot */
    empty?(props: VideoSlotData): any;
}
/** Video CSS class map. @keywords video classes styles */
export type VideoClasses = {
    main: ConstrClass;
    stage: string;
    player: string;
    embed: string;
    poster: string;
    playOverlay: string;
    playOverlayButton: string;
    loading: string;
    controls: string;
    timeline: string;
    timelineTrack: string;
    timelineBuffered: string;
    timelineProgress: string;
    timelineInput: string;
    controlsBar: string;
    controlsStart: string;
    controlsEnd: string;
    controlButton: string;
    time: string;
    volume: string;
    volumeSlider: string;
    badge: string;
    overlay: string;
    error: string;
    empty: string;
};