import { isObjectNotArray, isPrototypeKey } from '@dxtmisha/functional-basic'
import type {
  VideoEmbedOptions,
  VideoOptions,
  VideoProviderName,
  VideoProviderSpecificOptions
} from '../../types/videoTypes'

/** Default time polling interval in milliseconds / Интервал опроса времени по умолчанию в мс */
const DEFAULT_TIME_UPDATE_INTERVAL_MS = 250

/** Minimum allowed time polling interval in milliseconds / Минимальный интервал опроса времени в мс */
const MIN_TIME_UPDATE_INTERVAL_MS = 50

/** Maximum allowed time polling interval in milliseconds / Максимальный интервал опроса времени в мс */
const MAX_TIME_UPDATE_INTERVAL_MS = 10000

/** Minimum allowed playback rate / Минимальная скорость воспроизведения */
const MIN_PLAYBACK_RATE = 0.1

/** Maximum allowed playback rate / Максимальная скорость воспроизведения */
const MAX_PLAYBACK_RATE = 16

/**
 * Clamps a numeric value into `[minimum, maximum]`.
 *
 * Ограничивает числовое значение диапазоном `[minimum, maximum]`.
 * @param value input number / входное число
 * @param minimum lower bound / нижняя граница
 * @param maximum upper bound / верхняя граница
 * @returns clamped number / ограниченное число
 */
function clampNumber(value: number, minimum: number, maximum: number): number {
  return Math.min(maximum, Math.max(minimum, value))
}

/**
 * Shallow-clones a plain record while filtering out prototype pollution keys.
 *
 * Поверхностно клонирует объект, исключая ключи загрязнения прототипа.
 * @param value source object / исходный объект
 * @returns cloned plain record or undefined / клонированный объект или undefined
 */
function cloneSafeRecord(value: unknown): Record<string, unknown> | undefined {
  if (!isObjectNotArray(value)) {
    return undefined
  }

  const result: Record<string, unknown> = {}

  for (const [key, item] of Object.entries(value)) {
    if (isPrototypeKey(key)) {
      continue
    }

    if (Array.isArray(item)) {
      result[key] = [...item]
    } else if (isObjectNotArray(item)) {
      result[key] = cloneSafeRecord(item)
    } else {
      result[key] = item
    }
  }

  return result
}

/**
 * Deeply clones provider-specific options while dropping prototype keys.
 *
 * Глубоко клонирует специфичные опции провайдеров, фильтруя опасные ключи прототипа.
 * @param providerOptions provider options object / объект опций провайдеров
 * @returns cloned options or undefined / клонированные опции или undefined
 */
function cloneProviderOptions(
  providerOptions?: VideoProviderSpecificOptions
): VideoProviderSpecificOptions | undefined {
  if (!isObjectNotArray(providerOptions)) {
    return undefined
  }

  return cloneSafeRecord(providerOptions) as VideoProviderSpecificOptions
}

/**
 * Merges provider-specific option patches per provider without clobbering sibling keys.
 *
 * Объединяет обновления опций провайдеров на уровне каждого провайдера без перезаписи соседних ключей.
 * @param base existing provider options / текущие опции провайдеров
 * @param patch incoming provider options patch / входящие обновления
 * @returns merged cloned options or undefined / объединённые опции или undefined
 */
function mergeProviderOptions(
  base?: VideoProviderSpecificOptions,
  patch?: VideoProviderSpecificOptions
): VideoProviderSpecificOptions | undefined {
  const clonedBase = cloneProviderOptions(base)
  const clonedPatch = cloneProviderOptions(patch)

  if (!clonedBase) {
    return clonedPatch
  }

  if (!clonedPatch) {
    return clonedBase
  }

  const merged: Record<string, unknown> = { ...clonedBase }

  for (const [providerKey, patchValue] of Object.entries(clonedPatch)) {
    if (isPrototypeKey(providerKey)) {
      continue
    }

    const baseValue = merged[providerKey]

    if (isObjectNotArray(baseValue) && isObjectNotArray(patchValue)) {
      const nextProviderValue: Record<string, unknown> = { ...baseValue }

      for (const [optionKey, optionValue] of Object.entries(patchValue)) {
        if (isPrototypeKey(optionKey)) {
          continue
        }

        const existingOptionValue = nextProviderValue[optionKey]

        if (isObjectNotArray(existingOptionValue) && isObjectNotArray(optionValue)) {
          nextProviderValue[optionKey] = { ...existingOptionValue, ...optionValue }
        } else {
          nextProviderValue[optionKey] = optionValue
        }
      }

      merged[providerKey] = nextProviderValue
    } else {
      merged[providerKey] = patchValue
    }
  }

  return merged as VideoProviderSpecificOptions
}

/**
 * Stores and normalizes configuration options for a video controller instance.
 *
 * Хранит и нормализует параметры конфигурации экземпляра видеоконтроллера.
 */
export class VideoConfig {
  /** Current normalized options / Текущие нормализованные опции */
  protected options: VideoOptions = {}

  /**
   * Constructor initializes configuration with normalized initial options.
   *
   * Конструктор инициализирует конфигурацию нормализованными начальными опциями.
   * @param initialOptions initial video options / начальные опции видео
   */
  constructor(initialOptions: VideoOptions = {}) {
    this.set(initialOptions)
  }

  /**
   * Checks whether autoplay is enabled.
   *
   * Проверяет, включено ли автовоспроизведение.
   * @returns true if autoplay is enabled / true, если автовоспроизведение включено
   */
  isAutoplay(): boolean {
    return this.options.autoplay === true
  }

  /**
   * Checks whether native player controls are enabled (defaults to `true`).
   *
   * Проверяет, включены ли стандартные элементы управления (по умолчанию `true`).
   * @returns true if controls are shown / true, если элементы управления включены
   */
  isControls(): boolean {
    return this.options.controls !== false
  }

  /**
   * Checks whether looping playback is enabled.
   *
   * Проверяет, включён ли повтор воспроизведения.
   * @returns true if looping is enabled / true, если повтор включён
   */
  isLoop(): boolean {
    return this.options.loop === true
  }

  /**
   * Checks whether audio starts muted.
   *
   * Проверяет, отключён ли звук по умолчанию.
   * @returns true if muted / true, если звук отключён
   */
  isMuted(): boolean {
    return this.options.muted === true
  }

  /**
   * Checks whether inline mobile playback is enabled (defaults to `true`).
   *
   * Проверяет, включено ли встроенное воспроизведение на мобильных устройствах (по умолчанию `true`).
   * @returns true if playsInline is enabled / true, если включён playsInline
   */
  isPlaysInline(): boolean {
    return this.options.playsInline !== false
  }

  /**
   * Returns a defensive shallow copy of current video options.
   *
   * Возвращает защитную копию текущих опций видео.
   * @returns normalized options copy / копия нормализованных опций
   */
  get(): VideoOptions {
    return {
      ...this.options,
      embed: this.getEmbed(),
      providerOptions: this.getProviderOptions()
    }
  }

  /**
   * Returns a defensive copy of embed markup options.
   *
   * Возвращает копию опций генерации кода вставки.
   * @returns embed options or undefined / опции вставки или undefined
   */
  getEmbed(): VideoEmbedOptions | undefined {
    if (!this.options.embed) {
      return undefined
    }

    return {
      ...this.options.embed,
      attributes: this.options.embed.attributes
        ? { ...this.options.embed.attributes }
        : undefined
    }
  }

  /**
   * Returns optional end playback offset in seconds.
   *
   * Возвращает опциональное время окончания воспроизведения в секундах.
   * @returns end time in seconds or undefined / время окончания в секундах или undefined
   */
  getEndTime(): number | undefined {
    return this.options.endTime
  }

  /**
   * Returns preferred UI language code.
   *
   * Возвращает предпочитаемый код языка интерфейса.
   * @returns language code or undefined / код языка или undefined
   */
  getLanguage(): string | undefined {
    return this.options.language
  }

  /**
   * Returns normalized initial playback rate (defaults to `1`).
   *
   * Возвращает нормализованную начальную скорость воспроизведения (по умолчанию `1`).
   * @returns playback rate / скорость воспроизведения
   */
  getPlaybackRate(): number {
    return this.options.playbackRate ?? 1
  }

  /**
   * Returns poster image URL for direct video.
   *
   * Возвращает URL обложки для прямого видео.
   * @returns poster URL or undefined / URL обложки или undefined
   */
  getPoster(): string | undefined {
    return this.options.poster
  }

  /**
   * Returns HTML5 preload attribute hint.
   *
   * Возвращает режим предзагрузки для HTML5-видео.
   * @returns preload mode or undefined / режим предзагрузки или undefined
   */
  getPreload(): 'none' | 'metadata' | 'auto' | undefined {
    return this.options.preload
  }

  /**
   * Returns explicit provider override identifier, if configured.
   *
   * Возвращает явно заданный идентификатор провайдера, если он указан.
   * @returns provider identifier or undefined / идентификатор провайдера или undefined
   */
  getProvider(): VideoProviderName | undefined {
    return this.options.provider
  }

  /**
   * Returns a defensive copy of provider-specific options.
   *
   * Возвращает защитную копию опций конкретных провайдеров.
   * @returns provider options object or undefined / объект опций провайдеров или undefined
   */
  getProviderOptions(): VideoProviderSpecificOptions | undefined {
    return cloneProviderOptions(this.options.providerOptions)
  }

  /**
   * Returns optional start playback offset in seconds.
   *
   * Возвращает опциональную начальную позицию воспроизведения в секундах.
   * @returns start time in seconds or undefined / начальная позиция в секундах или undefined
   */
  getStartTime(): number | undefined {
    return this.options.startTime
  }

  /**
   * Returns normalized time polling interval in milliseconds.
   *
   * Возвращает нормализованный интервал опроса времени в миллисекундах.
   * @returns interval in milliseconds / интервал в миллисекундах
   */
  getTimeUpdateIntervalMs(): number {
    return this.options.timeUpdateIntervalMs ?? DEFAULT_TIME_UPDATE_INTERVAL_MS
  }

  /**
   * Returns normalized initial volume in `[0, 1]` (defaults to `1`).
   *
   * Возвращает нормализованную начальную громкость в диапазоне `[0, 1]` (по умолчанию `1`).
   * @returns normalized volume / нормализованная громкость
   */
  getVolume(): number {
    return this.options.volume ?? 1
  }

  /**
   * Replaces all configuration options with normalized values.
   *
   * Полностью заменяет конфигурацию нормализованными значениями.
   * @param options next options / новые опции
   * @returns current instance / текущий экземпляр
   */
  set(options: VideoOptions = {}): this {
    this.options = this.normalizeOptions(options)
    return this
  }

  /**
   * Updates autoplay flag.
   *
   * Обновляет флаг автовоспроизведения.
   * @param autoplay autoplay flag / флаг автовоспроизведения
   * @returns current instance / текущий экземпляр
   */
  setAutoplay(autoplay: boolean): this {
    this.options.autoplay = autoplay
    return this
  }

  /**
   * Updates controls visibility flag.
   *
   * Обновляет флаг отображения элементов управления.
   * @param controls controls flag / флаг отображения элементов управления
   * @returns current instance / текущий экземпляр
   */
  setControls(controls: boolean): this {
    this.options.controls = controls
    return this
  }

  /**
   * Replaces embed markup options.
   *
   * Заменяет опции генерации кода вставки.
   * @param embed embed options / опции вставки
   * @returns current instance / текущий экземпляр
   */
  setEmbed(embed?: VideoEmbedOptions): this {
    this.options.embed = embed
      ? {
          ...embed,
          attributes: embed.attributes ? { ...embed.attributes } : undefined
        }
      : undefined
    return this
  }

  /**
   * Updates loop playback flag.
   *
   * Обновляет флаг повтора воспроизведения.
   * @param loop loop flag / флаг повтора
   * @returns current instance / текущий экземпляр
   */
  setLoop(loop: boolean): this {
    this.options.loop = loop
    return this
  }

  /**
   * Updates muted audio flag.
   *
   * Обновляет флаг отключения звука.
   * @param muted muted flag / флаг отключения звука
   * @returns current instance / текущий экземпляр
   */
  setMuted(muted: boolean): this {
    this.options.muted = muted
    return this
  }

  /**
   * Updates playback rate clamped to `[0.1, 16]`.
   *
   * Обновляет скорость воспроизведения в диапазоне `[0.1, 16]`.
   * @param playbackRate speed multiplier / множитель скорости
   * @returns current instance / текущий экземпляр
   */
  setPlaybackRate(playbackRate: number): this {
    if (typeof playbackRate === 'number' && Number.isFinite(playbackRate)) {
      this.options.playbackRate = clampNumber(playbackRate, MIN_PLAYBACK_RATE, MAX_PLAYBACK_RATE)
    }

    return this
  }

  /**
   * Merges provider-specific options into configuration.
   *
   * Объединяет опции конкретных провайдеров с текущей конфигурацией.
   * @param providerOptions provider-specific options / опции конкретных провайдеров
   * @returns current instance / текущий экземпляр
   */
  setProviderOptions(providerOptions?: VideoProviderSpecificOptions): this {
    if (isObjectNotArray(providerOptions)) {
      this.options.providerOptions = mergeProviderOptions(this.options.providerOptions, providerOptions)
    } else {
      this.options.providerOptions = undefined
    }

    return this
  }

  /**
   * Updates volume clamped to `[0, 1]`.
   *
   * Обновляет громкость в диапазоне `[0, 1]`.
   * @param volume normalized volume / нормализованная громкость
   * @returns current instance / текущий экземпляр
   */
  setVolume(volume: number): this {
    if (typeof volume === 'number' && Number.isFinite(volume)) {
      this.options.volume = clampNumber(volume, 0, 1)
    }

    return this
  }

  /**
   * Partially merges new options into existing configuration.
   *
   * Частично объединяет новые опции с текущей конфигурацией.
   * @param partialOptions partial options patch / частичные обновления опций
   * @returns current instance / текущий экземпляр
   */
  update(partialOptions: Partial<VideoOptions>): this {
    this.options = this.normalizeOptions({
      ...this.options,
      ...partialOptions,
      embed: partialOptions.embed
        ? {
            ...this.options.embed,
            ...partialOptions.embed,
            attributes: partialOptions.embed.attributes
              ? { ...this.options.embed?.attributes, ...partialOptions.embed.attributes }
              : this.options.embed?.attributes
          }
        : this.options.embed,
      providerOptions: partialOptions.providerOptions
        ? mergeProviderOptions(this.options.providerOptions, partialOptions.providerOptions)
        : this.options.providerOptions
    })

    return this
  }

  /**
   * Clears all configuration options back to defaults.
   *
   * Сбрасывает все опции конфигурации к значениям по умолчанию.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.options = {}
    return this
  }

  /**
   * Normalizes raw options and clamps numeric bounds.
   *
   * Нормализует входные опции и ограничивает числовые значения допустимыми пределами.
   * @param options raw video options / сырые опции видео
   * @returns normalized options object / нормализованный объект опций
   */
  protected normalizeOptions(options: VideoOptions): VideoOptions {
    const normalized: VideoOptions = {
      ...options,
      embed: options.embed
        ? {
            ...options.embed,
            attributes: options.embed.attributes ? { ...options.embed.attributes } : undefined
          }
        : undefined,
      providerOptions: cloneProviderOptions(options.providerOptions)
    }

    if (typeof options.volume === 'number' && Number.isFinite(options.volume)) {
      normalized.volume = clampNumber(options.volume, 0, 1)
    } else {
      delete normalized.volume
    }

    if (typeof options.playbackRate === 'number' && Number.isFinite(options.playbackRate)) {
      normalized.playbackRate = clampNumber(options.playbackRate, MIN_PLAYBACK_RATE, MAX_PLAYBACK_RATE)
    } else {
      delete normalized.playbackRate
    }

    if (typeof options.startTime === 'number' && Number.isFinite(options.startTime) && options.startTime >= 0) {
      normalized.startTime = options.startTime
    } else {
      delete normalized.startTime
    }

    if (typeof options.endTime === 'number' && Number.isFinite(options.endTime) && options.endTime >= 0) {
      normalized.endTime = options.endTime
    } else {
      delete normalized.endTime
    }

    if (typeof options.timeUpdateIntervalMs === 'number' && Number.isFinite(options.timeUpdateIntervalMs)) {
      normalized.timeUpdateIntervalMs = clampNumber(
        Math.round(options.timeUpdateIntervalMs),
        MIN_TIME_UPDATE_INTERVAL_MS,
        MAX_TIME_UPDATE_INTERVAL_MS
      )
    } else {
      delete normalized.timeUpdateIntervalMs
    }

    return normalized
  }
}
