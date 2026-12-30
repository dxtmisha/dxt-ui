import type { VideoStateSnapshot, VideoStatus } from '../../types/videoTypes'

/** Minimum allowed playback rate / Минимальная скорость воспроизведения */
const MIN_PLAYBACK_RATE = 0.1

/** Maximum allowed playback rate / Максимальная скорость воспроизведения */
const MAX_PLAYBACK_RATE = 16

/**
 * Tracks runtime playback state and provides immutable snapshots.
 *
 * Отслеживает состояние воспроизведения во время выполнения и возвращает неизменяемые снимки.
 */
export class VideoState {
  /** Current playback lifecycle status / Текущий статус жизненного цикла */
  protected status: VideoStatus = 'idle'

  /** Whether player is ready for interaction / Готов ли плеер к взаимодействию */
  protected ready: boolean = false

  /** Current playback position in seconds / Текущая позиция воспроизведения в секундах */
  protected currentTime: number = 0

  /** Total video duration in seconds / Общая длительность видео в секундах */
  protected duration: number = 0

  /** Buffered position in seconds / Позиция буферизации в секундах */
  protected buffered: number = 0

  /** Normalized volume level in `[0, 1]` / Нормализованная громкость в `[0, 1]` */
  protected volume: number = 1

  /** Whether audio output is muted / Отключён ли звук */
  protected muted: boolean = false

  /** Playback speed multiplier / Множитель скорости воспроизведения */
  protected playbackRate: number = 1

  /** Whether playback loops / Включён ли повтор воспроизведения */
  protected loop: boolean = false

  /** Whether fullscreen mode is active / Активен ли полноэкранный режим */
  protected fullscreen: boolean = false

  /** Last recorded error value / Последняя зафиксированная ошибка */
  protected error?: unknown

  /**
   * Constructor initializes state defaults.
   *
   * Конструктор инициализирует начальные значения состояния.
   * @param initialState optional initial overrides / опциональные начальные переопределения
   */
  constructor(initialState: Partial<VideoStateSnapshot> = {}) {
    this.update(initialState)
  }

  /**
   * Checks whether playback has ended.
   *
   * Проверяет, завершено ли воспроизведение.
   * @returns true if status is `'ended'` / true, если статус `'ended'`
   */
  isEnded(): boolean {
    return this.status === 'ended'
  }

  /**
   * Checks whether fullscreen mode is active.
   *
   * Проверяет, активен ли полноэкранный режим.
   * @returns fullscreen state / состояние полноэкранного режима
   */
  isFullscreen(): boolean {
    return this.fullscreen
  }

  /**
   * Checks whether looping playback is enabled.
   *
   * Проверяет, включён ли повтор воспроизведения.
   * @returns loop state / состояние повтора
   */
  isLoop(): boolean {
    return this.loop
  }

  /**
   * Checks whether audio is muted.
   *
   * Проверяет, отключён ли звук.
   * @returns muted state / состояние без звука
   */
  isMuted(): boolean {
    return this.muted
  }

  /**
   * Checks whether playback is inactive (status is neither `'playing'` nor `'buffering'`).
   *
   * Проверяет, что воспроизведение не активно (статус не `'playing'` и не `'buffering'`).
   * @returns true if neither playing nor buffering / true, если статус не `'playing'` и не `'buffering'`
   */
  isPaused(): boolean {
    return this.status !== 'playing' && this.status !== 'buffering'
  }

  /**
   * Checks whether playback is active.
   *
   * Проверяет, идёт ли воспроизведение.
   * @returns true if status is `'playing'` / true, если статус `'playing'`
   */
  isPlaying(): boolean {
    return this.status === 'playing'
  }

  /**
   * Checks whether player is initialized and ready.
   *
   * Проверяет, готов ли плеер.
   * @returns ready flag / флаг готовности
   */
  isReady(): boolean {
    return this.ready
  }

  /**
   * Returns buffered position in seconds.
   *
   * Возвращает позицию буферизации в секундах.
   * @returns buffered seconds / буферизированные секунды
   */
  getBuffered(): number {
    return this.buffered
  }

  /**
   * Returns current playback time in seconds.
   *
   * Возвращает текущую позицию воспроизведения в секундах.
   * @returns current time in seconds / текущее время в секундах
   */
  getCurrentTime(): number {
    return this.currentTime
  }

  /**
   * Returns total media duration in seconds.
   *
   * Возвращает общую длительность видео в секундах.
   * @returns duration in seconds / длительность в секундах
   */
  getDuration(): number {
    return this.duration
  }

  /**
   * Returns last recorded playback error, if any.
   *
   * Возвращает последнюю зафиксированную ошибку, если она есть.
   * @returns error payload or undefined / ошибка или undefined
   */
  getError(): unknown {
    return this.error
  }

  /**
   * Returns playback speed multiplier.
   *
   * Возвращает множитель скорости воспроизведения.
   * @returns playback rate / скорость воспроизведения
   */
  getPlaybackRate(): number {
    return this.playbackRate
  }

  /**
   * Returns an immutable snapshot of all state fields.
   *
   * Возвращает неизменяемый снимок всех полей состояния.
   * @returns state snapshot / снимок состояния
   */
  getSnapshot(): VideoStateSnapshot {
    return {
      status: this.status,
      ready: this.ready,
      currentTime: this.currentTime,
      duration: this.duration,
      buffered: this.buffered,
      volume: this.volume,
      muted: this.muted,
      playbackRate: this.playbackRate,
      loop: this.loop,
      fullscreen: this.fullscreen,
      error: this.error
    }
  }

  /**
   * Returns current lifecycle status.
   *
   * Возвращает текущий статус жизненного цикла.
   * @returns lifecycle status / статус жизненного цикла
   */
  getStatus(): VideoStatus {
    return this.status
  }

  /**
   * Returns normalized volume level in `[0, 1]`.
   *
   * Возвращает нормализованную громкость в диапазоне `[0, 1]`.
   * @returns volume level / уровень громкости
   */
  getVolume(): number {
    return this.volume
  }

  /**
   * Sets buffered position in seconds.
   *
   * Устанавливает позицию буферизации в секундах.
   * @param buffered buffered seconds / буферизированные секунды
   * @returns current instance / текущий экземпляр
   */
  setBuffered(buffered: number): this {
    if (typeof buffered === 'number' && Number.isFinite(buffered)) {
      this.buffered = Math.max(0, buffered)
    }

    return this
  }

  /**
   * Sets current playback time in seconds.
   *
   * Устанавливает текущую позицию воспроизведения в секундах.
   * @param currentTime current time in seconds / текущее время в секундах
   * @returns current instance / текущий экземпляр
   */
  setCurrentTime(currentTime: number): this {
    if (typeof currentTime === 'number' && Number.isFinite(currentTime)) {
      this.currentTime = Math.max(0, currentTime)
    }

    return this
  }

  /**
   * Sets total duration in seconds.
   *
   * Устанавливает общую длительность видео в секундах.
   * @param duration total duration in seconds / общая длительность в секундах
   * @returns current instance / текущий экземпляр
   */
  setDuration(duration: number): this {
    if (typeof duration === 'number' && Number.isFinite(duration)) {
      this.duration = Math.max(0, duration)
    }

    return this
  }

  /**
   * Sets last playback error.
   *
   * Записывает последнюю ошибку воспроизведения.
   * @param error error value / значение ошибки
   * @returns current instance / текущий экземпляр
   */
  setError(error: unknown): this {
    this.error = error
    return this
  }

  /**
   * Sets fullscreen mode flag.
   *
   * Устанавливает флаг полноэкранного режима.
   * @param fullscreen fullscreen state / состояние полноэкранного режима
   * @returns current instance / текущий экземпляр
   */
  setFullscreen(fullscreen: boolean): this {
    this.fullscreen = fullscreen
    return this
  }

  /**
   * Sets loop playback flag.
   *
   * Устанавливает флаг повтора воспроизведения.
   * @param loop loop state / состояние повтора
   * @returns current instance / текущий экземпляр
   */
  setLoop(loop: boolean): this {
    this.loop = loop
    return this
  }

  /**
   * Sets muted audio flag.
   *
   * Устанавливает флаг отключения звука.
   * @param muted muted state / состояние без звука
   * @returns current instance / текущий экземпляр
   */
  setMuted(muted: boolean): this {
    this.muted = muted
    return this
  }

  /**
   * Sets playback speed multiplier clamped to `[0.1, 16]`.
   *
   * Устанавливает скорость воспроизведения в диапазоне `[0.1, 16]`.
   * @param playbackRate speed multiplier / множитель скорости
   * @returns current instance / текущий экземпляр
   */
  setPlaybackRate(playbackRate: number): this {
    if (typeof playbackRate === 'number' && Number.isFinite(playbackRate)) {
      this.playbackRate = Math.min(MAX_PLAYBACK_RATE, Math.max(MIN_PLAYBACK_RATE, playbackRate))
    }

    return this
  }

  /**
   * Sets player ready flag.
   *
   * Устанавливает флаг готовности плеера.
   * @param ready ready state / состояние готовности
   * @returns current instance / текущий экземпляр
   */
  setReady(ready: boolean): this {
    this.ready = ready
    return this
  }

  /**
   * Sets lifecycle status.
   *
   * Устанавливает статус жизненного цикла.
   * @param status new status / новый статус
   * @returns current instance / текущий экземпляр
   */
  setStatus(status: VideoStatus): this {
    this.status = status
    return this
  }

  /**
   * Sets volume level clamped to `[0, 1]`.
   *
   * Устанавливает уровень громкости в диапазоне `[0, 1]`.
   * @param volume volume level / уровень громкости
   * @returns current instance / текущий экземпляр
   */
  setVolume(volume: number): this {
    if (typeof volume === 'number' && Number.isFinite(volume)) {
      this.volume = Math.min(1, Math.max(0, volume))
    }

    return this
  }

  /**
   * Applies partial state updates.
   *
   * Применяет частичные обновления состояния.
   * @param partialState partial state patch / частичные обновления состояния
   * @returns current instance / текущий экземпляр
   */
  update(partialState: Partial<VideoStateSnapshot>): this {
    if (partialState.status !== undefined) {
      this.setStatus(partialState.status)
    }

    if (partialState.ready !== undefined) {
      this.setReady(partialState.ready)
    }

    if (partialState.currentTime !== undefined) {
      this.setCurrentTime(partialState.currentTime)
    }

    if (partialState.duration !== undefined) {
      this.setDuration(partialState.duration)
    }

    if (partialState.buffered !== undefined) {
      this.setBuffered(partialState.buffered)
    }

    if (partialState.volume !== undefined) {
      this.setVolume(partialState.volume)
    }

    if (partialState.muted !== undefined) {
      this.setMuted(partialState.muted)
    }

    if (partialState.playbackRate !== undefined) {
      this.setPlaybackRate(partialState.playbackRate)
    }

    if (partialState.loop !== undefined) {
      this.setLoop(partialState.loop)
    }

    if (partialState.fullscreen !== undefined) {
      this.setFullscreen(partialState.fullscreen)
    }

    if ('error' in partialState) {
      this.setError(partialState.error)
    }

    return this
  }

  /**
   * Resets state fields to default idle values.
   *
   * Сбрасывает поля состояния к начальным значениям.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.status = 'idle'
    this.ready = false
    this.currentTime = 0
    this.duration = 0
    this.buffered = 0
    this.volume = 1
    this.muted = false
    this.playbackRate = 1
    this.loop = false
    this.fullscreen = false
    this.error = undefined

    return this
  }
}
