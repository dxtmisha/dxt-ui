import { ref } from 'vue'
import { type ConstrBind, isNumber } from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { TextInclude } from '../../classes/TextInclude'
import type { SliderValueType } from '../Slider'
import type { VideoEngine } from './VideoEngine'
import type { VideoPropsBasic } from './props'

/**
 * Formats playback duration in seconds into `MM:SS` or `HH:MM:SS`.
 *
 * Форматирует длительность в секундах в строку `MM:SS` или `HH:MM:SS`.
 * @param seconds duration in seconds / длительность в секундах
 * @returns formatted timestamp string / отформатированная строка времени
 */
export function formatVideoTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00'
  }

  const totalSeconds = Math.floor(seconds)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const remainingSeconds = totalSeconds % 60
  const paddedSeconds = String(remainingSeconds).padStart(2, '0')

  if (hours > 0) {
    const paddedMinutes = String(minutes).padStart(2, '0')
    return `${hours}:${paddedMinutes}:${paddedSeconds}`
  }

  return `${minutes}:${paddedSeconds}`
}

/**
 * Helper class managing timeline scrubbing, progress percentages, and volume range bindings.
 *
 * Вспомогательный класс управления шкалой перемотки, процентами прогресса и привязками громкости.
 */
export class VideoTimeline {
  /** Whether user is currently dragging the timeline scrubber / Перетаскивает ли пользователь шкалу перемотки */
  readonly isScrubbing = ref<boolean>(false)

  /** Pending scrub time in seconds / Предварительное время при перетаскивании в секундах */
  readonly scrubTime = ref<number>(0)

  /** Whether the user moved the timeline during the current scrub gesture / Изменял ли пользователь позицию в текущем перетаскивании */
  protected hasScrubChange: boolean = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param engine video engine getter / геттер движка видео
   * @param text text include getter / геттер локализации текстов
   */
  constructor(
    protected readonly props: Readonly<VideoPropsBasic>,
    protected readonly engine: () => VideoEngine,
    protected readonly text: () => TextInclude
  ) {
  }

  /** Effective displayed time taking scrubbing into account / Отображаемое время с учётом перемотки */
  get displayTime(): number {
    return this.isScrubbing.value ? this.scrubTime.value : this.engine().currentTime.value
  }

  /** Formatted displayed current time string / Отформатированное текущее время */
  get currentTimeFormatted(): string {
    return formatVideoTime(this.displayTime)
  }

  /** Formatted total duration string / Отформатированная общая длительность */
  get durationFormatted(): string {
    return formatVideoTime(this.engine().duration.value)
  }

  /** Playback progress percentage clamped to `[0, 100]` / Процент прогресса в диапазоне `[0, 100]` */
  get progressPercent(): number {
    const duration = this.engine().duration.value
    if (!Number.isFinite(duration) || duration <= 0) {
      return 0
    }

    return Math.min(100, Math.max(0, (this.displayTime / duration) * 100))
  }

  /** Buffered percentage clamped to `[0, 100]` / Процент буферизации в диапазоне `[0, 100]` */
  get bufferedPercent(): number {
    const engine = this.engine()
    const duration = engine.duration.value
    if (!Number.isFinite(duration) || duration <= 0) {
      return 0
    }

    return Math.min(100, Math.max(0, (engine.buffered.value / duration) * 100))
  }

  /** Timeline range input HTML and ARIA bindings / HTML и ARIA привязки шкалы перемотки */
  get timelineInputBinds(): ConstrBind {
    const engine = this.engine()
    const duration = engine.duration.value > 0 ? engine.duration.value : 0
    const isDisabled = Boolean(this.props.disabled) || Boolean(this.props.readonly) || !engine.hasCapability('seek') || duration <= 0
    const currentFormatted = this.currentTimeFormatted
    const totalFormatted = this.durationFormatted

    return {
      'type': 'range',
      'min': 0,
      'max': duration,
      'step': 0.1,
      'value': this.displayTime,
      'disabled': isDisabled,
      ...AriaStaticInclude.label(this.text().videoSeek),
      ...AriaStaticInclude.valueMinMax(
        Math.round(this.displayTime * 10) / 10,
        0,
        Math.round(duration * 10) / 10
      ),
      'aria-valuetext': `${currentFormatted} / ${totalFormatted}`,
      'onInput': this.onTimelineInput,
      'onChange': this.onTimelineChange,
      'onPointerdown': this.onScrubStart,
      'onPointerup': this.onScrubEnd,
      'onPointercancel': this.onScrubEnd,
      'onBlur': this.onScrubEnd
    }
  }

  /** Volume range input HTML and ARIA bindings (fallback when Slider component is not registered) / HTML и ARIA привязки ползунка громкости (резервный вариант) */
  get volumeInputBinds(): ConstrBind {
    const engine = this.engine()
    const isDisabled = Boolean(this.props.disabled) || Boolean(this.props.readonly) || !engine.hasCapability('volume')
    const effectiveVolume = engine.muted.value ? 0 : engine.volume.value
    const percent = Math.round(effectiveVolume * 100)

    return {
      'type': 'range',
      'min': 0,
      'max': 1,
      'step': 0.05,
      'value': effectiveVolume,
      'disabled': isDisabled,
      ...AriaStaticInclude.label(this.text().videoVolume),
      ...AriaStaticInclude.valueMinMax(percent, 0, 100),
      'aria-valuetext': `${percent}%`,
      'onInput': this.onVolumeInput
    }
  }

  /** Connected Slider component bindings for volume control / Привязки компонента Slider для управления громкостью */
  get volumeSliderBinds(): ConstrBind {
    const engine = this.engine()
    const isDisabled = Boolean(this.props.disabled) || Boolean(this.props.readonly) || !engine.hasCapability('volume')
    const effectiveVolume = engine.muted.value ? 0 : engine.volume.value
    const percent = Math.round(effectiveVolume * 100)

    return {
      min: 0,
      max: 100,
      step: 5,
      value: percent,
      disabled: isDisabled,
      showThumbLabel: false,
      ariaLabel: this.text().videoVolume,
      onInputLite: this.onVolumeSliderChange,
      onChangeLite: this.onVolumeSliderChange
    }
  }

  /** Starts scrubbing interaction / Начинает перетаскивание шкалы */
  readonly onScrubStart = (): void => {
    this.isScrubbing.value = true
    this.hasScrubChange = false
    this.scrubTime.value = this.engine().currentTime.value
  }

  /** Ends scrubbing interaction and commits pending seek / Завершает перетаскивание и применяет позицию */
  readonly onScrubEnd = (): void => {
    if (!this.isScrubbing.value) {
      return
    }

    const shouldSeek = this.hasScrubChange
    const target = this.scrubTime.value
    this.isScrubbing.value = false
    this.hasScrubChange = false

    if (shouldSeek) {
      void this.engine().seek(target)
    }
  }

  /** Handles live timeline range input changes / Обрабатывает ввод значения шкалы перемотки */
  readonly onTimelineInput = (event: Event): void => {
    const target = event.target as HTMLInputElement | null
    const parsed = target ? Number(target.value) : Number.NaN

    if (!Number.isFinite(parsed)) {
      return
    }

    this.scrubTime.value = parsed

    if (this.isScrubbing.value) {
      this.hasScrubChange = true
    } else {
      void this.engine().seek(parsed)
    }
  }

  /** Commits timeline seek on change / Применяет позицию перемотки по событию change */
  readonly onTimelineChange = (event: Event): void => {
    const target = event.target as HTMLInputElement | null
    const parsed = target ? Number(target.value) : Number.NaN

    this.isScrubbing.value = false
    this.hasScrubChange = false

    if (Number.isFinite(parsed)) {
      void this.engine().seek(parsed)
    }
  }

  /** Handles volume slider input updates / Обрабатывает изменение ползунка громкости */
  readonly onVolumeInput = (event: Event): void => {
    const target = event.target as HTMLInputElement | null
    const parsed = target ? Number(target.value) : Number.NaN

    if (!Number.isFinite(parsed)) {
      return
    }

    const clamped = Math.min(1, Math.max(0, parsed))
    const engine = this.engine()

    if (clamped > 0 && engine.muted.value) {
      void engine.setMuted(false)
    }

    void engine.setVolume(clamped)
  }

  /**
   * Handles volume updates emitted by connected Slider component (`0..100`).
   *
   * Обрабатывает обновления громкости от подключённого компонента Slider (`0..100`).
   * @param value slider value in `[0, 100]` / значение слайдера в `[0, 100]`
   */
  readonly onVolumeSliderChange = (value: SliderValueType): void => {
    const numeric = isNumber(value) ? value : value[0]
    if (!Number.isFinite(numeric)) {
      return
    }

    const clamped = Math.min(1, Math.max(0, numeric / 100))
    const engine = this.engine()
    const shouldUnmute = clamped > 0 && engine.muted.value

    if (!shouldUnmute && Math.abs(clamped - engine.volume.value) < 0.001) {
      return
    }

    if (shouldUnmute) {
      void engine.setMuted(false)
    }

    void engine.setVolume(clamped)
  }
}
