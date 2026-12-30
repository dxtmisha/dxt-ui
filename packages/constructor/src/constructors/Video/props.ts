import type { ConstrBind } from '@dxtmisha/functional'
import type {
  VideoEmbedOptions,
  VideoProviderName,
  VideoProviderSpecificOptions
} from '@dxtmisha/video'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type {
  TextErrorPropsInclude,
  TextLoadingPropsInclude,
  TextMorePropsInclude,
  TextPausePropsInclude,
  TextPlayPropsInclude,
  TextRetryPropsInclude,
  TextStopPropsInclude,
  TextVideoEmptyPropsInclude,
  TextVideoErrorPropsInclude,
  TextVideoFullscreenExitPropsInclude,
  TextVideoFullscreenPropsInclude,
  TextVideoLoopPropsInclude,
  TextVideoMutePropsInclude,
  TextVideoPictureInPicturePropsInclude,
  TextVideoPlaybackRatePropsInclude,
  TextVideoPropsInclude,
  TextVideoSeekPropsInclude,
  TextVideoUnmutePropsInclude,
  TextVideoVolumePropsInclude
} from '../../types/textTypes'
import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconPropsBasic, IconPropsInclude, IconValue } from '../Icon'
import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { MenuPropsBasic } from '../Menu'
import type { ProgressPropsBasic, ProgressPropsInclude } from '../Progress'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { SliderPropsBasic } from '../Slider'

import type { VideoControlsMode } from './basicTypes'

/** Video design token properties / Свойства дизайн-токенов Video */
type VideoPropsToken = {
  // :type [!] System label / Системная метка
  aspectRatio?: 'wide' | 'standard' | 'square' | 'vertical' | 'cinema' | 'auto'
  fit?: 'contain' | 'cover'
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the Video component.
 *
 * Базовые свойства компонента Video.
 */
export type VideoPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic,
  Image extends ImagePropsBasic = ImagePropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic,
  Slider extends SliderPropsBasic = SliderPropsBasic,
  Menu extends MenuPropsBasic = MenuPropsBasic
> = AriaLabelPropsInclude
  & ButtonPropsInclude<Button>
  & IconPropsInclude<Icon>
  & ImagePropsInclude<Image>
  & ProgressPropsInclude<Progress>
  & SkeletonPropsInclude
  & TextErrorPropsInclude
  & TextLoadingPropsInclude
  & TextMorePropsInclude
  & TextPausePropsInclude
  & TextPlayPropsInclude
  & TextRetryPropsInclude
  & TextStopPropsInclude
  & TextVideoEmptyPropsInclude
  & TextVideoErrorPropsInclude
  & TextVideoFullscreenExitPropsInclude
  & TextVideoFullscreenPropsInclude
  & TextVideoLoopPropsInclude
  & TextVideoMutePropsInclude
  & TextVideoPictureInPicturePropsInclude
  & TextVideoPlaybackRatePropsInclude
  & TextVideoPropsInclude
  & TextVideoSeekPropsInclude
  & TextVideoUnmutePropsInclude
  & TextVideoVolumePropsInclude
  & {
    /** Video source URL or media path / URL источника видео или путь к медиафайлу */
    src?: string
    /** Explicit provider override / Явное переопределение провайдера */
    provider?: VideoProviderName
    /** Provider-specific configuration options / Специфичные настройки провайдера */
    providerOptions?: VideoProviderSpecificOptions
    /** Embed HTML descriptor overrides / Переопределения дескриптора HTML-вставки */
    embed?: VideoEmbedOptions
    /** Accessible video title / Доступный заголовок видео */
    title?: string
    /** Poster image URL / URL изображения-постера */
    poster?: string
    /** Show preview poster facade before mounting live player / Показывать фасад-превью до монтирования плеера */
    preview?: boolean
    /** Show provider name badge / Показывать бейдж с названием провайдера */
    showProviderBadge?: boolean

    /** Start playback automatically / Начинать воспроизведение автоматически */
    autoplay?: boolean
    /** Start playback muted (two-way via update:muted) / Начинать воспроизведение без звука */
    muted?: boolean
    /** Loop playback (two-way via update:loop) / Повторять воспроизведение */
    loop?: boolean
    /** Play inline on mobile browsers / Воспроизводить встроенно на мобильных устройствах */
    playsInline?: boolean
    /** Direct video preload hint / Режим предзагрузки для прямого видео */
    preload?: 'none' | 'metadata' | 'auto'
    /** Initial volume in [0, 1] / Начальная громкость в [0, 1] */
    volume?: number
    /** Initial playback speed multiplier / Начальная скорость воспроизведения */
    playbackRate?: number
    /** Available playback rate cycle presets / Доступные значения цикла скорости воспроизведения */
    playbackRates?: readonly number[]
    /** Initial playback offset in seconds / Начальная позиция в секундах */
    startTime?: number
    /** Optional playback end time in seconds / Опциональное время окончания в секундах */
    endTime?: number
    /** Polling interval for APIs without native timeupdate / Интервал опроса времени в мс */
    timeUpdateIntervalMs?: number

    /** Two-way playing state model / Двусторонняя модель состояния воспроизведения */
    modelPlaying?: boolean
    /** Two-way playback time model in seconds / Двусторонняя модель текущего времени в секундах */
    modelTime?: number
    /** Two-way volume model in [0, 1] / Двусторонняя модель громкости в [0, 1] */
    modelVolume?: number

    /** Controls display mode / Режим отображения элементов управления */
    controlsMode?: VideoControlsMode
    /** Show playback controls (false hides both custom and native controls) / Показывать панель управления (false скрывает и пользовательские, и нативные контролы) */
    showControls?: boolean
    /** Auto-hide custom controls after inactivity / Автоскрытие пользовательской панели после бездействия */
    autoHideControls?: boolean
    /** Delay in milliseconds before hiding controls / Задержка в мс до скрытия панели управления */
    controlsHideDelay?: number
    /** Show play/pause button / Показывать кнопку воспроизведения и паузы */
    showPlay?: boolean
    /** Show timeline scrubber / Показывать шкалу перемотки */
    showTimeline?: boolean
    /** Show current/duration time readout / Показывать счётчик времени */
    showTime?: boolean
    /** Show stop button / Показывать кнопку остановки */
    showStop?: boolean
    /** Show volume controls group (mute button and slider) / Показывать блок управления громкостью (кнопку и ползунок) */
    showVolume?: boolean
    /** Show mute toggle button / Показывать кнопку отключения звука */
    showMute?: boolean
    /** Show volume level slider / Показывать ползунок уровня громкости */
    showVolumeSlider?: boolean
    /** Show playback rate selector button / Показывать кнопку переключения скорости */
    showPlaybackRate?: boolean
    /** Show loop toggle button / Показывать кнопку повтора */
    showLoop?: boolean
    /** Show Picture-in-Picture button / Показывать кнопку картинка-в-картинке */
    showPictureInPicture?: boolean
    /** Show fullscreen toggle button / Показывать кнопку полноэкранного режима */
    showFullscreen?: boolean
    /** Enable keyboard shortcuts / Включить горячие клавиши */
    keyboard?: boolean
    /** Seek step in seconds for keyboard arrows / Шаг перемотки в секундах для стрелок клавиатуры */
    seekStep?: number
    /** Volume step in [0, 1] for keyboard arrows / Шаг громкости в [0, 1] для стрелок клавиатуры */
    volumeStep?: number

    /** External error flag / Внешний флаг ошибки */
    error?: boolean
    /** Custom error message text / Пользовательский текст ошибки */
    errorMessage?: string
    /** Disabled state / Заблокированное состояние */
    disabled?: boolean
    /** Readonly state / Состояние только для чтения */
    readonly?: boolean
    /** Additional attributes for volume slider component / Дополнительные атрибуты компонента слайдера громкости */
    sliderAttrs?: ConstrBind<Slider>
    /** Additional attributes for toolbar overflow menu component / Дополнительные атрибуты компонента меню переполнения панели */
    menuAttrs?: ConstrBind<Menu>
    /** Tabindex for keyboard focus on root container / Атрибут tabindex для фокуса на контейнере */
    tabindex?: number

    /** Play icon / Иконка воспроизведения */
    iconPlay?: IconValue<Icon>
    /** Pause icon / Иконка паузы */
    iconPause?: IconValue<Icon>
    /** Stop icon / Иконка остановки */
    iconStop?: IconValue<Icon>
    /** Volume unmuted icon / Иконка включённого звука */
    iconVolume?: IconValue<Icon>
    /** Volume muted icon / Иконка выключенного звука */
    iconMute?: IconValue<Icon>
    /** Playback speed icon in overflow menu / Иконка скорости воспроизведения в меню переполнения */
    iconPlaybackRate?: IconValue<Icon>
    /** Overflow menu trigger icon / Иконка кнопки вызова меню переполнения */
    iconMore?: IconValue<Icon>
    /** Enter fullscreen icon / Иконка входа в полноэкранный режим */
    iconFullscreen?: IconValue<Icon>
    /** Exit fullscreen icon / Иконка выхода из полноэкранного режима */
    iconFullscreenExit?: IconValue<Icon>
    /** Picture-in-Picture icon / Иконка картинка-в-картинке */
    iconPictureInPicture?: IconValue<Icon>
    /** Loop icon / Иконка повтора */
    iconLoop?: IconValue<Icon>
    /** Retry icon / Иконка повтора загрузки */
    iconRetry?: IconValue<Icon>
    /** Error icon / Иконка ошибки */
    iconError?: IconValue<Icon>
    /** Empty state icon / Иконка пустого состояния */
    iconEmpty?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type VideoProps = VideoPropsBasic & VideoPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsVideo = {
  controlsMode: 'custom' as VideoControlsMode,
  showControls: true,
  autoHideControls: true,
  controlsHideDelay: 2500,
  playsInline: true,
  preload: 'metadata' as const,
  volume: 1,
  playbackRate: 1,
  playbackRates: [0.5, 0.75, 1, 1.25, 1.5, 2] as const,
  showPlay: true,
  showTimeline: true,
  showTime: true,
  showVolume: true,
  showMute: true,
  showVolumeSlider: true,
  showFullscreen: true,
  keyboard: true,
  seekStep: 5,
  volumeStep: 0.1,
  iconPlay: 'play_arrow',
  iconPause: 'pause',
  iconStop: 'stop',
  iconVolume: 'volume_up',
  iconMute: 'volume_off',
  iconPlaybackRate: 'speed',
  iconMore: 'more_vert',
  iconFullscreen: 'fullscreen',
  iconFullscreenExit: 'fullscreen_exit',
  iconPictureInPicture: 'picture_in_picture_alt',
  iconLoop: 'repeat',
  iconRetry: 'refresh',
  iconError: 'error_outline',
  iconEmpty: 'ondemand_video',
  ...{
    // :default [!] System label / Системная метка
    aspectRatio: 'wide',
    fit: 'contain'
    // :default [!] System label / Системная метка
  }
}
