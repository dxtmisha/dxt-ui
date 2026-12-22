import { ErrorCenterThrow } from '@dxtmisha/functional-basic'

import { CmsNotificationAbstract } from './CmsNotificationAbstract'
import { CmsVerification } from '../CmsVerification'
import { CMS_SMS_ERROR_GROUP } from '../../media/errors/cmsSmsErrorCauseList'
import type {
  CmsNotificationProviderOptions,
  CmsSmsMessage,
  CmsSmsNormalizedMessage
} from '../../types/cmsNotificationTypes'

/**
 * Abstract base class for CMS SMS delivery providers (Twilio, Vonage, AWS SNS, etc.).
 * Extends `CmsNotificationAbstract` with E.164 digit-only phone recipient validation, required text body checks, and flexible sender ID support.
 *
 * Абстрактный базовый класс для провайдеров отправки SMS в CMS (Twilio, Vonage, AWS SNS и др.).
 * Расширяет `CmsNotificationAbstract`, добавляя валидацию телефонных номеров получателей (цифры E.164), проверку текста сообщения и поддержку буквенно-цифрового имени отправителя.
 */
export abstract class CmsSmsAbstract extends CmsNotificationAbstract<
  CmsSmsMessage,
  CmsSmsNormalizedMessage
> {
  /** ErrorCenter group name for SMS errors / Имя группы ошибок ErrorCenter для SMS */
  protected readonly errorGroup = CMS_SMS_ERROR_GROUP

  /**
   * Initializes the SMS provider with optional `prefix` and `defaultFrom` sender ID or phone number.
   *
   * Инициализирует SMS-провайдер с необязательным `prefix` и `defaultFrom` (имя отправителя или номер телефона).
   * @param options SMS provider configuration / Конфигурация SMS-провайдера
   */
  constructor(options: CmsNotificationProviderOptions = {}) {
    super(options)
    this.initDefaultFrom(options.defaultFrom)
  }

  /**
   * Validates and normalizes an outgoing SMS message.
   *
   * Проверяет и нормализует исходящее SMS-сообщение.
   * @param message Raw SMS message / Исходное SMS-сообщение
   * @returns Validated and normalized SMS payload / Проверенное и нормализованное SMS-сообщение
   */
  protected override normalizeMessage(message: CmsSmsMessage): CmsSmsNormalizedMessage {
    const to = this.normalizeRecipients(message.to, true)
    const from = this.resolveFrom(message.from)
    const text = CmsVerification.normalizeOptionalText(message.text) ?? undefined

    if (text === undefined) {
      return ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'invalidMessage'
      })
    }

    const group = CmsVerification.normalizeGroup(message.group)
    const metadata = this.sanitizeMetadata(message.metadata)

    return {
      to,
      text,
      ...(from !== undefined ? { from } : {}),
      ...(group !== undefined ? { group } : {}),
      ...(metadata !== undefined ? { metadata } : {})
    }
  }

  /**
   * Validates and normalizes a single SMS recipient phone number using `CmsVerification.normalizePhone`.
   *
   * Проверяет и нормализует один номер телефона получателя через `CmsVerification.normalizePhone`.
   * @param recipient Raw phone number / Исходный номер телефона
   * @returns Normalized E.164 digit-only phone number / Нормализованный номер телефона (цифры E.164)
   */
  protected override normalizeRecipient(recipient: unknown): string {
    const normalized = CmsVerification.normalizePhone(recipient, false)

    if (!normalized) {
      return ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'invalidRecipient',
        details: { recipient }
      })
    }

    return normalized
  }
}
