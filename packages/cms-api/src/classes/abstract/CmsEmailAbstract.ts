import {
  ErrorCenterThrow,
  isArray,
  isObjectNotArray,
  isString
} from '@dxtmisha/functional-basic'

import { CmsNotificationAbstract } from './CmsNotificationAbstract'
import { CmsVerification } from '../CmsVerification'
import { CMS_EMAIL_ERROR_GROUP } from '../../media/errors/cmsEmailErrorCauseList'
import type {
  CmsEmailMessage,
  CmsEmailNormalizedMessage,
  CmsNotificationAttachment,
  CmsNotificationProviderOptions
} from '../../types/cmsNotificationTypes'

/**
 * Abstract base class for CMS email delivery providers (SMTP, Resend, SendGrid, SES, etc.).
 * Extends `CmsNotificationAbstract` with email address validation, required subject/body checks, CC/BCC deduplication, and attachment validation.
 *
 * Абстрактный базовый класс для провайдеров отправки email в CMS (SMTP, Resend, SendGrid, SES и др.).
 * Расширяет `CmsNotificationAbstract`, добавляя валидацию email-адресов, проверку темы и тела письма, дедупликацию CC/BCC и проверку вложений.
 */
export abstract class CmsEmailAbstract extends CmsNotificationAbstract<
  CmsEmailMessage,
  CmsEmailNormalizedMessage
> {
  /** ErrorCenter group name for email errors / Имя группы ошибок ErrorCenter для email */
  protected readonly errorGroup = CMS_EMAIL_ERROR_GROUP

  /**
   * Initializes the email provider with optional `prefix` and validated `defaultFrom` email address.
   *
   * Инициализирует email-провайдер с необязательным `prefix` и проверенным email-адресом `defaultFrom`.
   * @param options Email provider configuration / Конфигурация email-провайдера
   */
  constructor(options: CmsNotificationProviderOptions = {}) {
    super(options)
    this.initDefaultFrom(options.defaultFrom)
  }

  /**
   * Validates and normalizes an email attachments array.
   *
   * Проверяет и нормализует массив вложений email-сообщения.
   * @param attachments Raw attachments list / Исходный список вложений
   * @returns Validated attachments array or `undefined` / Проверенный массив вложений или `undefined`
   */
  protected normalizeAttachments(
    attachments: unknown
  ): CmsNotificationAttachment[] | undefined {
    if (attachments === undefined) {
      return undefined
    }

    if (!isArray(attachments)) {
      return ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'invalidMessage',
        message: 'Email attachments must be an array.'
      })
    }

    const normalized: CmsNotificationAttachment[] = []

    for (let index = 0, length = attachments.length; index < length; index++) {
      const item = attachments[index]

      if (
        !isObjectNotArray(item)
        || !isString(item.filename)
        || item.filename.trim().length === 0
        || this.hasControlCharacters(item.filename)
        || (
          !isString(item.content)
          && !ArrayBuffer.isView(item.content)
          && !(item.content instanceof ArrayBuffer)
        )
      ) {
        return ErrorCenterThrow.on({
          group: this.errorGroup,
          code: 'invalidMessage',
          message: 'Each email attachment requires a safe non-empty filename and valid content.'
        })
      }

      const contentType = CmsVerification.normalizeOptionalText(item.contentType) ?? undefined
      if (contentType !== undefined && this.hasControlCharacters(contentType)) {
        return ErrorCenterThrow.on({
          group: this.errorGroup,
          code: 'invalidMessage',
          message: 'Email attachment contentType must not contain control characters.'
        })
      }

      normalized.push({
        filename: item.filename.trim(),
        content: item.content as string | Uint8Array | ArrayBuffer,
        ...(contentType !== undefined ? { contentType } : {})
      })
    }

    return normalized.length > 0 ? normalized : undefined
  }

  /**
   * Validates and normalizes an outgoing email message.
   *
   * Проверяет и нормализует исходящее email-сообщение.
   * @param message Raw email message / Исходное email-сообщение
   * @returns Validated and normalized email payload / Проверенное и нормализованное email-сообщение
   */
  protected override normalizeMessage(message: CmsEmailMessage): CmsEmailNormalizedMessage {
    const to = this.normalizeRecipients(message.to, true)
    const cc = this.normalizeRecipients(message.cc, false)
    const bcc = this.normalizeRecipients(message.bcc, false)
    const from = this.resolveFrom(message.from)
    const replyTo = this.normalizeOptionalSender(message.replyTo)
    const subject = isString(message.subject) ? message.subject.trim() : ''
    const text = CmsVerification.normalizeOptionalText(message.text) ?? undefined
    const html = CmsVerification.normalizeOptionalText(message.html) ?? undefined

    if (
      subject.length === 0
      || this.hasControlCharacters(subject)
      || (text === undefined && html === undefined)
    ) {
      return ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'invalidMessage'
      })
    }

    const group = CmsVerification.normalizeGroup(message.group)
    const metadata = this.sanitizeMetadata(message.metadata)
    const attachments = this.normalizeAttachments(message.attachments)

    return {
      to,
      subject,
      ...(from !== undefined ? { from } : {}),
      ...(text !== undefined ? { text } : {}),
      ...(html !== undefined ? { html } : {}),
      ...(cc.length > 0 ? { cc } : {}),
      ...(bcc.length > 0 ? { bcc } : {}),
      ...(replyTo !== undefined ? { replyTo } : {}),
      ...(attachments !== undefined ? { attachments } : {}),
      ...(group !== undefined ? { group } : {}),
      ...(metadata !== undefined ? { metadata } : {})
    }
  }

  /**
   * Validates and normalizes an optional email sender or reply-to address.
   *
   * Проверяет и нормализует необязательный email-адрес отправителя или `replyTo`.
   * @param value Raw email address / Исходный email-адрес
   * @param isError Whether to throw on invalid email format / Нужно ли выбрасывать ошибку при некорректном формате email
   * @returns Normalized lowercase email or `undefined` / Нормализованный email в нижнем регистре или `undefined`
   */
  protected override normalizeOptionalSender(
    value: unknown,
    isError: boolean = true
  ): string | undefined {
    const raw = CmsVerification.normalizeOptionalText(value)
    if (raw === undefined || raw === null) {
      return undefined
    }

    if (!isError) {
      return CmsVerification.normalizeEmail(raw, false) || undefined
    }

    return this.normalizeRecipient(raw)
  }

  /**
   * Validates and normalizes a single email recipient address using `CmsVerification.normalizeEmail`.
   *
   * Проверяет и нормализует один email-адрес получателя через `CmsVerification.normalizeEmail`.
   * @param recipient Raw email address / Исходный email-адрес
   * @returns Normalized lowercase email address / Нормализованный email в нижнем регистре
   */
  protected override normalizeRecipient(recipient: unknown): string {
    const normalized = CmsVerification.normalizeEmail(recipient, false)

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
