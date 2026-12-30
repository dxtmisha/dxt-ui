import type { ComputedRef, Ref } from 'vue'
import type { ConstrClass } from '@dxtmisha/functional'
import type {
  VideoCapabilities,
  VideoEmbedDescriptor,
  VideoEmbedOptions,
  VideoEventMap,
  VideoParsedSource,
  VideoProviderName,
  VideoStatus
} from '@dxtmisha/video'

import type { ButtonComponentInclude } from '../Button'
import type { IconComponentInclude } from '../Icon'
import type { ImageComponentInclude } from '../Image'
import type { MenuComponentInclude } from '../Menu'
import type { ProgressComponentInclude } from '../Progress'
import type { SliderComponentInclude } from '../Slider'
import type { VideoSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type VideoComponents = ButtonComponentInclude
  & IconComponentInclude
  & ImageComponentInclude
  & MenuComponentInclude
  & ProgressComponentInclude
  & SliderComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type VideoEmits = {
  /** Fired when player is ready / Событие готовности плеера */
  'ready': [payload: VideoEventMap['ready']]
  /** Fired when playback starts / Событие начала воспроизведения */
  'play': [payload: VideoEventMap['play']]
  /** Fired when playback pauses / Событие паузы */
  'pause': [payload: VideoEventMap['pause']]
  /** Fired when playback stops / Событие остановки */
  'stop': [payload: VideoEventMap['stop']]
  /** Fired when playback finishes / Событие завершения */
  'ended': [payload: VideoEventMap['ended']]
  /** Fired when buffering state changes / Событие изменения буферизации */
  'buffering': [payload: VideoEventMap['buffering']]
  /** Fired on time progress updates / Событие обновления времени */
  'timeupdate': [payload: VideoEventMap['timeupdate']]
  /** Fired when duration changes / Событие изменения длительности */
  'durationchange': [payload: VideoEventMap['durationchange']]
  /** Fired when volume changes / Событие изменения громкости */
  'volumechange': [payload: VideoEventMap['volumechange']]
  /** Fired when mute state changes / Событие изменения беззвучного режима */
  'mutechange': [payload: VideoEventMap['mutechange']]
  /** Fired when playback rate changes / Событие изменения скорости */
  'ratechange': [payload: VideoEventMap['ratechange']]
  /** Fired after seek finishes / Событие завершения перемотки */
  'seeked': [payload: VideoEventMap['seeked']]
  /** Fired on lifecycle status change / Событие изменения статуса */
  'statechange': [payload: VideoEventMap['statechange']]
  /** Fired when fullscreen mode changes / Событие изменения полноэкранного режима */
  'fullscreenchange': [payload: VideoEventMap['fullscreenchange']]
  /** Fired when an error occurs / Событие ошибки */
  'error': [payload: VideoEventMap['error']]
  /** Two-way playing state update / Обновление состояния воспроизведения */
  'update:modelPlaying': [value: boolean]
  /** Two-way playback time update / Обновление текущего времени */
  'update:modelTime': [value: number]
  /** Two-way volume update / Обновление громкости */
  'update:modelVolume': [value: number]
  /** Two-way muted flag update / Обновление флага без звука */
  'update:muted': [value: boolean]
  /** Two-way loop flag update / Обновление флага повтора */
  'update:loop': [value: boolean]
}

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные экспортируемые свойства и методы.
 */
export interface VideoExpose {
  /** Current playback lifecycle status / Текущий статус воспроизведения */
  readonly status: Ref<VideoStatus>
  /** Whether player is ready / Готов ли плеер */
  readonly isReady: ComputedRef<boolean>
  /** Whether programmatic control API is available / Доступен ли программный API управления */
  readonly isControl: Ref<boolean>
  /** Whether playback is active / Идёт ли воспроизведение */
  readonly isPlaying: ComputedRef<boolean>
  /** Current playback time in seconds / Текущее время в секундах */
  readonly currentTime: Ref<number>
  /** Total media duration in seconds / Длительность видео в секундах */
  readonly duration: Ref<number>
  /** Buffered end position in seconds / Позиция буферизации в секундах */
  readonly buffered: Ref<number>
  /** Current volume in [0, 1] / Текущая громкость в [0, 1] */
  readonly volume: Ref<number>
  /** Whether audio is muted / Отключён ли звук */
  readonly muted: Ref<boolean>
  /** Current playback speed multiplier / Текущая скорость воспроизведения */
  readonly playbackRate: Ref<number>
  /** Whether looping is enabled / Включён ли повтор */
  readonly loop: Ref<boolean>
  /** Whether fullscreen mode is active / Активен ли полноэкранный режим */
  readonly fullscreen: Ref<boolean>
  /** Resolved provider identifier / Определённый идентификатор провайдера */
  readonly provider: Ref<VideoProviderName | undefined>
  /** Parsed source metadata / Разобранные метаданные источника */
  readonly info: Ref<VideoParsedSource | undefined>
  /** Supported player capabilities / Поддерживаемые возможности */
  readonly capabilities: Ref<VideoCapabilities>
  /** Starts playback / Запускает воспроизведение */
  play(): Promise<void>
  /** Pauses playback / Ставит на паузу */
  pause(): Promise<void>
  /** Stops playback / Останавливает воспроизведение */
  stop(): Promise<void>
  /** Toggles play/pause / Переключает воспроизведение/паузу */
  toggle(): Promise<void>
  /** Seeks playback to seconds / Перематывает на секунду */
  seek(seconds: number): Promise<void>
  /** Sets volume in [0, 1] / Устанавливает громкость */
  setVolume(volume: number): Promise<void>
  /** Mutes audio / Отключает звук */
  mute(): Promise<void>
  /** Unmutes audio / Включает звук */
  unmute(): Promise<void>
  /** Sets muted flag / Устанавливает флаг без звука */
  setMuted(muted: boolean): Promise<void>
  /** Sets playback speed multiplier / Устанавливает скорость */
  setPlaybackRate(rate: number): Promise<void>
  /** Sets loop flag / Устанавливает флаг повтора */
  setLoop(loop: boolean): Promise<void>
  /** Requests fullscreen mode / Запрашивает полноэкранный режим */
  requestFullscreen(): Promise<void>
  /** Exits fullscreen mode / Выходит из полноэкранного режима */
  exitFullscreen(): Promise<void>
  /** Requests Picture-in-Picture mode / Запрашивает картинка-в-картинке */
  requestPictureInPicture(): Promise<void>
  /** Exits Picture-in-Picture mode / Выходит из картинка-в-картинке */
  exitPictureInPicture(): Promise<void>
  /** Reloads video source / Перезагружает источник видео */
  reload(): Promise<void>
  /** Returns safe embed HTML code / Возвращает безопасный HTML-код вставки */
  getEmbedCode(options?: VideoEmbedOptions): string
  /** Returns embed descriptor object / Возвращает дескриптор вставки */
  getEmbedDescriptor(options?: VideoEmbedOptions): VideoEmbedDescriptor | undefined
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface VideoSlots {
  /** Default slot rendered over stage / Основной слот поверх сцены */
  default?(props: VideoSlotData): any
  /** Custom preview poster slot / Слот пользовательской обложки-превью */
  poster?(props: VideoSlotData): any
  /** Custom controls bar slot / Слот пользовательской панели управления */
  controls?(props: VideoSlotData): any
  /** Custom persistent overlay slot / Слот пользовательского оверлея */
  overlay?(props: VideoSlotData): any
  /** Custom loading state slot / Слот состояния загрузки */
  loading?(props: VideoSlotData): any
  /** Custom error state slot / Слот состояния ошибки */
  error?(props: VideoSlotData): any
  /** Custom empty state slot / Слот пустого состояния */
  empty?(props: VideoSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type VideoClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  stage: string
  player: string
  embed: string
  poster: string
  playOverlay: string
  playOverlayButton: string
  loading: string
  controls: string
  timeline: string
  timelineTrack: string
  timelineBuffered: string
  timelineProgress: string
  timelineInput: string
  controlsBar: string
  controlsStart: string
  controlsEnd: string
  controlButton: string
  time: string
  volume: string
  volumeSlider: string
  badge: string
  overlay: string
  error: string
  empty: string
  // :classes [!] System label / Системная метка
}
