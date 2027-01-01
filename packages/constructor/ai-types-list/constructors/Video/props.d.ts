// md5:6d5efb1a1f01ce225cf24ab433616295 true
import type { ConstrBind } from '@dxtmisha/functional';
import type { VideoEmbedOptions, VideoProviderName, VideoProviderSpecificOptions } from '@dxtmisha/video';

type VideoPropsToken = {
    aspectRatio?: 'wide' | 'standard' | 'square' | 'vertical' | 'cinema' | 'auto';
    fit?: 'contain' | 'cover';
    disabled?: boolean;
    readonly?: boolean;
};

/** Base properties of the Video component, covering sources, providers, controls, playback options and icons. @keywords video player props options media */
export type VideoPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Slider extends SliderPropsBasic = SliderPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = AriaLabelPropsInclude & ButtonPropsInclude<Button> & IconPropsInclude<Icon> & ImagePropsInclude<Image> & ModelPropsLoop & ModelPropsMuted & ModelPropsPlaying & ModelPropsTime & ModelPropsVolume & ProgressPropsInclude<Progress> & SkeletonPropsInclude & TextErrorPropsInclude & TextLoadingPropsInclude & TextMorePropsInclude & TextPausePropsInclude & TextPlayPropsInclude & TextRetryPropsInclude & TextStopPropsInclude & TextVideoEmptyPropsInclude & TextVideoErrorPropsInclude & TextVideoFullscreenExitPropsInclude & TextVideoFullscreenPropsInclude & TextVideoLoopPropsInclude & TextVideoMutePropsInclude & TextVideoPictureInPicturePropsInclude & TextVideoPlaybackRatePropsInclude & TextVideoPropsInclude & TextVideoSeekPropsInclude & TextVideoUnmutePropsInclude & TextVideoVolumePropsInclude & {
    /** Video source URL or media path */
    src?: string;
    /** Explicit provider override */
    provider?: VideoProviderName;
    /** Provider-specific configuration options */
    providerOptions?: VideoProviderSpecificOptions;
    /** Embed HTML descriptor overrides */
    embed?: VideoEmbedOptions;
    /** Accessible video title */
    title?: string;
    /** Poster image URL */
    poster?: string;
    /** Show preview poster facade before mounting live player */
    preview?: boolean;
    /** Show provider name badge */
    showProviderBadge?: boolean;
    /** Start playback automatically */
    autoplay?: boolean;
    /** Play inline on mobile browsers */
    playsInline?: boolean;
    /** Direct video preload hint */
    preload?: 'none' | 'metadata' | 'auto';
    /** Initial playback speed multiplier */
    playbackRate?: number;
    /** Available playback rate cycle presets */
    playbackRates?: readonly number[];
    /** Initial playback offset in seconds */
    startTime?: number;
    /** Optional playback end time in seconds */
    endTime?: number;
    /** Polling interval for APIs without native timeupdate */
    timeUpdateIntervalMs?: number;
    /** Controls display mode */
    controlsMode?: VideoControlsMode;
    /** Show playback controls (false hides both custom and native controls) */
    showControls?: boolean;
    /** Auto-hide custom controls after inactivity */
    autoHideControls?: boolean;
    /** Delay in milliseconds before hiding controls */
    controlsHideDelay?: number;
    /** Show play/pause button */
    showPlay?: boolean;
    /** Show timeline scrubber */
    showTimeline?: boolean;
    /** Show current/duration time readout */
    showTime?: boolean;
    /** Show stop button */
    showStop?: boolean;
    /** Show volume controls group (mute button and slider) */
    showVolume?: boolean;
    /** Show mute toggle button */
    showMute?: boolean;
    /** Show volume level slider */
    showVolumeSlider?: boolean;
    /** Show playback rate selector button */
    showPlaybackRate?: boolean;
    /** Show loop toggle button */
    showLoop?: boolean;
    /** Show Picture-in-Picture button */
    showPictureInPicture?: boolean;
    /** Show fullscreen toggle button */
    showFullscreen?: boolean;
    /** Enable keyboard shortcuts */
    keyboard?: boolean;
    /** Seek step in seconds for keyboard arrows */
    seekStep?: number;
    /** Volume step in [0, 1] for keyboard arrows */
    volumeStep?: number;
    /** External error flag */
    error?: boolean;
    /** Custom error message text */
    errorMessage?: string;
    /** Disabled state */
    disabled?: boolean;
    /** Readonly state */
    readonly?: boolean;
    /** Additional attributes for volume slider component */
    sliderAttrs?: ConstrBind<Slider>;
    /** Additional attributes for toolbar overflow menu component */
    menuAttrs?: ConstrBind<Menu>;
    /** Tabindex for keyboard focus on root container */
    tabindex?: number;
    /** Play icon */
    iconPlay?: IconValue<Icon>;
    /** Pause icon */
    iconPause?: IconValue<Icon>;
    /** Stop icon */
    iconStop?: IconValue<Icon>;
    /** Volume unmuted icon */
    iconVolume?: IconValue<Icon>;
    /** Volume muted icon */
    iconMute?: IconValue<Icon>;
    /** Playback speed icon in overflow menu */
    iconPlaybackRate?: IconValue<Icon>;
    /** Overflow menu trigger icon */
    iconMore?: IconValue<Icon>;
    /** Enter fullscreen icon */
    iconFullscreen?: IconValue<Icon>;
    /** Exit fullscreen icon */
    iconFullscreenExit?: IconValue<Icon>;
    /** Picture-in-Picture icon */
    iconPictureInPicture?: IconValue<Icon>;
    /** Loop icon */
    iconLoop?: IconValue<Icon>;
    /** Retry icon */
    iconRetry?: IconValue<Icon>;
    /** Error icon */
    iconError?: IconValue<Icon>;
    /** Empty state icon */
    iconEmpty?: IconValue<Icon>;
};

export type VideoProps = VideoPropsBasic & VideoPropsToken;

/** Default values for Video component properties. @keywords video defaults config constants */
export declare const defaultsVideo: {
    aspectRatio: string;
    fit: string;
    controlsMode: VideoControlsMode;
    showControls: boolean;
    autoHideControls: boolean;
    controlsHideDelay: number;
    playsInline: boolean;
    preload: "metadata";
    volume: number;
    playbackRate: number;
    playbackRates: readonly [
        0.5,
        0.75,
        1,
        1.25,
        1.5,
        2
    ];
    showPlay: boolean;
    showTimeline: boolean;
    showTime: boolean;
    showVolume: boolean;
    showMute: boolean;
    showVolumeSlider: boolean;
    showFullscreen: boolean;
    keyboard: boolean;
    seekStep: number;
    volumeStep: number;
    iconPlay: string;
    iconPause: string;
    iconStop: string;
    iconVolume: string;
    iconMute: string;
    iconPlaybackRate: string;
    iconMore: string;
    iconFullscreen: string;
    iconFullscreenExit: string;
    iconPictureInPicture: string;
    iconLoop: string;
    iconRetry: string;
    iconError: string;
    iconEmpty: string;
};