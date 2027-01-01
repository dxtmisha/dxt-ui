// md5:3810b5a867f1308e819a9174a1540d5f true
import type { ConstrBind } from '@dxtmisha/functional';
import type { VideoCapabilities, VideoEmbedDescriptor, VideoParsedSource, VideoProviderName, VideoStatus } from '@dxtmisha/video';
export type VideoControlsMode = 'custom' | 'native' | 'none';
export type VideoAspectRatio = 'wide' | 'standard' | 'square' | 'vertical' | 'cinema' | 'auto';
export type VideoFit = 'contain' | 'cover';
export type VideoOverflowAction = 'stop' | 'mute' | 'playbackRate' | 'loop' | 'pictureInPicture' | 'fullscreen';
/** Responsive toolbar layout describing inline elements and overflow menu actions. @keywords video controls layout toolbar overflow responsive */
export type VideoControlsLayout = {
    /** Whether inline volume slider is shown */
    readonly showVolumeSlider: boolean;
    /** Whether formatted time readout is shown */
    readonly showTime: boolean;
    /** Toolbar actions grouped into the overflow menu */
    readonly overflowActions: readonly VideoOverflowAction[];
};
/** Unified reactive state and action bag exposed to video slots. @keywords video slot data state actions reactive */
export type VideoSlotData = {
    /** Current playback lifecycle status */
    status: VideoStatus;
    /** Resolved provider identifier */
    provider?: VideoProviderName;
    /** Parsed source metadata */
    info?: VideoParsedSource;
    /** Whether programmatic control API is available */
    isControl: boolean;
    /** Whether the player is ready */
    isReady: boolean;
    /** Whether playback is currently active */
    isPlaying: boolean;
    /** Whether playback is paused or idle */
    isPaused: boolean;
    /** Whether playback has ended */
    isEnded: boolean;
    /** Whether video is loading or buffering */
    isLoading: boolean;
    /** Whether error state is active */
    isError: boolean;
    /** Whether source is empty */
    isEmpty: boolean;
    /** Whether preview poster facade is visible */
    isPreview: boolean;
    /** Whether audio is muted */
    isMuted: boolean;
    /** Whether looping is enabled */
    isLoop: boolean;
    /** Whether fullscreen mode is active */
    isFullscreen: boolean;
    /** Current playback time in seconds */
    currentTime: number;
    /** Total duration in seconds */
    duration: number;
    /** Buffered end position in seconds */
    buffered: number;
    /** Current volume in [0, 1] */
    volume: number;
    /** Current playback speed multiplier */
    playbackRate: number;
    /** Formatted current time string */
    currentTimeFormatted: string;
    /** Formatted duration string */
    durationFormatted: string;
    /** Supported player capabilities */
    capabilities: VideoCapabilities;
    /** Resolved embed descriptor */
    embedDescriptor?: VideoEmbedDescriptor;
    /** Last error payload */
    error?: unknown;
    /** Starts playback */
    play: () => Promise<void>;
    /** Pauses playback */
    pause: () => Promise<void>;
    /** Stops playback */
    stop: () => Promise<void>;
    /** Toggles play/pause */
    toggle: () => Promise<void>;
    /** Seeks playback to seconds */
    seek: (seconds: number) => Promise<void>;
    /** Sets volume in [0, 1] */
    setVolume: (volume: number) => Promise<void>;
    /** Sets mute flag */
    setMuted: (muted: boolean) => Promise<void>;
    /** Toggles mute state */
    toggleMute: () => Promise<void>;
    /** Sets playback rate */
    setPlaybackRate: (rate: number) => Promise<void>;
    /** Cycles playback rate preset */
    cyclePlaybackRate: () => Promise<void>;
    /** Sets loop flag */
    setLoop: (loop: boolean) => Promise<void>;
    /** Toggles loop flag */
    toggleLoop: () => Promise<void>;
    /** Toggles fullscreen mode */
    toggleFullscreen: () => Promise<void>;
    /** Toggles Picture-in-Picture mode */
    togglePictureInPicture: () => Promise<void>;
    /** Reloads active video source */
    reload: () => Promise<void>;
};
/** Component inclusion contract for embedding Video. @keywords video component include embed */
export type VideoComponentInclude = {
    /** Video component configuration */
    video?: object;
};
/** Props inclusion contract for embedding Video inside another component. @keywords video props include embed attribute */
export type VideoPropsInclude<VideoPropsType extends VideoPropsBasic = VideoPropsBasic> = {
    /** Video source URL */
    video?: string;
    /** Additional attributes passed directly to the Video component */
    videoAttrs?: ConstrBind<VideoPropsType>;
};