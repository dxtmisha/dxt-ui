import {
  ErrorCenterThrow,
  isObjectNotArray,
  toArray
} from '@dxtmisha/functional-basic'

import { CmsProviderAbstract } from './CmsProviderAbstract'
import { CmsVerification } from '../CmsVerification'
import type {
  CmsNotificationMessageBase,
  CmsNotificationProvider,
  CmsNotificationProviderOptions,
  CmsNotificationRecipient,
  CmsNotificationResult,
  CmsNotificationSendListener
} from '../../types/cmsNotificationTypes'

/** Matches CR, LF, or NUL control characters unsafe in notification headers or sender IDs / Совпадает с управляющими символами CR, LF и NUL */
const REGEXP_CONTROL_CHARS = /[\r\n\0]/

/**
 * Shared abstract base class for CMS notification providers (`CmsEmailAbstract`, `CmsSmsAbstract`).
 * Extends `CmsProviderAbstract` with a unified delivery API (`send`, `toInitOptions`), recipient list normalization,
 * default sender resolution, metadata sanitization, result normalization, and `ErrorCenterThrow` error routing.
 *
 * Общий абстрактный базовый класс для провайдеров уведомлений CMS (`CmsEmailAbstract`, `CmsSmsAbstract`).
 * Расширяет `CmsProviderAbstract`, добавляя единый API отправки (`send`, `toInitOptions`), нормализацию получателей,
 * подстановку отправителя по умолчанию, очистку метаданных, нормализацию результата и маршрутизацию ошибок через `ErrorCenterThrow`.
 */
export abstract class CmsNotificationAbstract<
  TMessage extends CmsNotificationMessageBase,
  TNormalized extends TMessage = TMessage
> extends CmsProviderAbstract implements CmsNotificationProvider<TMessage, TNormalized> {
  /** Optional normalized default sender address or identifier / Необязательный нормализованный отправитель по умолчанию */
  protected defaultFrom?: string

  /**
   * Initializes the notification provider and binds `send` so it can be passed directly to `CmsEmail.init()`, `CmsSms.init()`, or `initCmsApi()`.
   *
   * Инициализирует провайдер уведомлений и привязывает метод `send` для прямой передачи в `CmsEmail.init()`, `CmsSms.init()` или `initCmsApi()`.
   * @param options Base notification provider options / Базовые параметры провайдера уведомлений
   */
  constructor(options: CmsNotificationProviderOptions = {}) {
    super(options)

    this.send = this.send.bind(this)
  }

  /**
   * Validates, normalizes, and delivers a notification message through the concrete provider implementation.
   * Validation errors preserve their specific error codes; unexpected provider exceptions are routed as `'send'`.
   *
   * Проверяет, нормализует и отправляет уведомление через конкретную реализацию провайдера.
   * Ошибки валидации сохраняют свои коды; неожиданные ошибки провайдера маршрутизируются с кодом `'send'`.
   * @param message Outgoing notification message / Исходящее сообщение уведомления
   * @returns Normalized delivery result / Нормализованный результат отправки
   */
  async send(message: TMessage): Promise<CmsNotificationResult> {
    if (!isObjectNotArray(message)) {
      return ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'invalidMessage',
        message: 'Notification message must be a plain object.'
      })
    }

    const normalized = this.normalizeMessage(message)

    try {
      const result = await this.sendRaw(normalized)
      return this.normalizeResult(result)
    } catch (error) {
      return this.handleError('send', error)
    }
  }

  /**
   * Returns bound initialization options compatible with `initCmsApi()` and static facades (`CmsEmail.init`, `CmsSms.init`).
   *
   * Возвращает привязанные параметры инициализации, совместимые с `initCmsApi()` и статическими фасадами (`CmsEmail.init`, `CmsSms.init`).
   * @returns Bound send callback and optional default sender / Привязанная функция отправки и необязательный отправитель по умолчанию
   */
  toInitOptions(): {
    send: CmsNotificationSendListener<TNormalized>
    defaultFrom?: string
  } {
    return {
      send: this.send,
      ...(this.defaultFrom !== undefined ? { defaultFrom: this.defaultFrom } : {})
    }
  }

  /**
   * Checks whether a string contains CR, LF, or NUL control characters.
   *
   * Проверяет, содержит ли строка управляющие символы CR, LF или NUL.
   * @param value String to inspect / Проверяемая строка
   * @returns True if unsafe control characters are present / True, если присутствуют небезопасные управляющие символы
   */
  protected hasControlCharacters(value: string): boolean {
    return REGEXP_CONTROL_CHARS.test(value)
  }

  /**
   * Validates and stores `options.defaultFrom`.
   * Must be called by subclasses after `super(options)` so `this.errorGroup` is already initialized.
   *
   * Проверяет и сохраняет `options.defaultFrom`.
   * Должен вызываться подклассами после `super(options)`, когда поле `this.errorGroup` уже инициализировано.
   * @param value Raw default sender option / Исходный параметр отправителя по умолчанию
   */
  protected initDefaultFrom(value: unknown): void {
    if (value !== undefined) {
      this.defaultFrom = this.resolveDefaultFrom(value)
    }
  }

  /**
   * Validates and normalizes the outgoing channel message prior to delivery.
   *
   * Проверяет и нормализует исходящее сообщение перед отправкой.
   * @param message Raw outgoing message / Исходное сообщение
   * @returns Validated and normalized message / Проверенное и нормализованное сообщение
   */
  protected abstract normalizeMessage(message: TMessage): TNormalized

  /**
   * Validates and normalizes an optional sender identifier or address.
   * Must return `undefined` when empty/omitted, or throw `invalidRecipient` (when `isError` is true) when malformed.
   *
   * Проверяет и нормализует необязательного отправителя.
   * Должен возвращать `undefined` для пустого значения или выбрасывать `invalidRecipient` (при `isError = true`) при некорректном формате.
   * @param value Raw sender value / Исходное значение отправителя
   * @param isError Whether to throw on invalid sender format / Нужно ли выбрасывать ошибку при некорректном формате
   * @returns Normalized sender or `undefined` / Нормализованный отправитель или `undefined`
   */
  protected normalizeOptionalSender(
    value: unknown,
    isError: boolean = true
  ): string | undefined {
    const normalized = CmsVerification.normalizeOptionalText(value)
    if (normalized === undefined || normalized === null) {
      return undefined
    }

    if (this.hasControlCharacters(normalized)) {
      if (!isError) {
        return undefined
      }

      return ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'invalidRecipient',
        message: 'Sender value must not contain control characters.'
      })
    }

    return normalized
  }

  /**
   * Normalizes and validates a single message recipient for the concrete channel.
   * Must return a non-empty normalized string or throw `invalidRecipient` via `ErrorCenterThrow`.
   *
   * Проверяет и нормализует одного получателя для конкретного канала.
   * @param recipient Raw recipient value / Исходное значение получателя
   * @returns Normalized non-empty recipient string / Нормализованная непустая строка получателя
   */
  protected abstract normalizeRecipient(recipient: unknown): string

  /**
   * Normalizes and validates a single recipient or recipient list, deduplicating identical normalized addresses in `O(n)`.
   *
   * Нормализует и проверяет одного получателя или список получателей, удаляя дубликаты за `O(n)`.
   * @param recipients Raw recipient or list / Исходный получатель или список
   * @param required Whether at least one valid recipient is required / Обязателен ли хотя бы один корректный получатель
   * @returns Deduplicated array of normalized recipients / Дедуплицированный массив нормализованных получателей
   */
  protected normalizeRecipients(
    recipients: CmsNotificationRecipient | null | undefined,
    required: boolean = true
  ): string[] {
    if (recipients === undefined || recipients === null) {
      if (required) {
        return ErrorCenterThrow.on({
          group: this.errorGroup,
          code: 'invalidRecipient'
        })
      }

      return []
    }

    const rawList = toArray(recipients)
    const seen = new Set<string>()
    const normalized: string[] = []

    for (let index = 0, length = rawList.length; index < length; index++) {
      const value = this.normalizeRecipient(rawList[index])

      if (!seen.has(value)) {
        seen.add(value)
        normalized.push(value)
      }
    }

    if (required && normalized.length === 0) {
      return ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'invalidRecipient'
      })
    }

    return normalized
  }

  /**
   * Normalizes a provider delivery return value (`void`, `boolean`, or `CmsNotificationResult`) into a strict `CmsNotificationResult`.
   *
   * Нормализует возвращённое провайдером значение (`void`, `boolean` или `CmsNotificationResult`) к строгому формату `CmsNotificationResult`.
   * @param result Raw provider return value / Исходный результат провайдера
   * @returns Normalized delivery result / Нормализованный результат отправки
   */
  protected normalizeResult(
    result: CmsNotificationResult | boolean | void
  ): CmsNotificationResult {
    if (result === undefined) {
      return { sent: true }
    }

    if (typeof result === 'boolean') {
      return { sent: result }
    }

    if (isObjectNotArray(result)) {
      const normalized: CmsNotificationResult = {
        sent: Boolean(result.sent)
      }
      const id = CmsVerification.normalizeOptionalText(result.id)
      const provider = CmsVerification.normalizeOptionalText(result.provider)

      if (id) {
        normalized.id = id
      }

      if (provider) {
        normalized.provider = provider
      }

      if (isObjectNotArray(result.metadata)) {
        normalized.metadata = CmsVerification.normalizeMetadata(result.metadata)
      }

      return normalized
    }

    return { sent: false }
  }

  /**
   * Validates and normalizes `options.defaultFrom` during provider construction, routing failures as `'config'`.
   *
   * Проверяет и нормализует `options.defaultFrom` при создании провайдера, маршрутизируя ошибки с кодом `'config'`.
   * @param value Raw default sender value / Исходное значение отправителя по умолчанию
   * @returns Normalized default sender string / Нормализованный отправитель по умолчанию
   */
  protected resolveDefaultFrom(value: unknown): string {
    const normalized = this.normalizeOptionalSender(value, false)

    if (normalized) {
      return normalized
    }

    return ErrorCenterThrow.on({
      group: this.errorGroup,
      code: 'config',
      message: 'Invalid defaultFrom sender value.'
    })
  }

  /**
   * Resolves the effective sender for a message, preferring explicit `message.from` over `this.defaultFrom`.
   *
   * Определяет итогового отправителя для сообщения, отдавая приоритет явному `message.from` перед `this.defaultFrom`.
   * @param from Raw optional message sender / Исходное необязательное поле `from`
   * @returns Normalized sender or `undefined` / Нормализованный отправитель или `undefined`
   */
  protected resolveFrom(from: unknown): string | undefined {
    const normalized = this.normalizeOptionalSender(from)
    return normalized ?? this.defaultFrom
  }

  /**
   * Normalizes optional metadata, preserving `undefined` when no metadata object was supplied.
   *
   * Нормализует необязательные метаданные, сохраняя `undefined`, если объект метаданных не передан.
   * @param metadata Raw metadata object / Исходный объект метаданных
   * @returns Sanitized metadata object or `undefined` / Очищенный объект метаданных или `undefined`
   */
  protected sanitizeMetadata(metadata: unknown): Record<string, unknown> | undefined {
    if (!isObjectNotArray(metadata)) {
      return undefined
    }

    return CmsVerification.normalizeMetadata(metadata)
  }

  /**
   * Executes the actual message delivery against the concrete external provider SDK or transport.
   *
   * Выполняет фактическую отправку сообщения через конкретный внешний провайдер или транспорт.
   * @param message Validated and normalized message / Проверенное и нормализованное сообщение
   * @returns Raw provider result (`CmsNotificationResult`, `boolean`, or `void`) / Результат отправки провайдера
   */
  protected abstract sendRaw(
    message: TNormalized
  ): Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void
}
