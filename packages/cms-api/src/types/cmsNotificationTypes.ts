import type { CmsProviderBaseOptions } from './cmsProviderTypes'

/** Single recipient or list of recipients / Один получатель или список получателей */
export type CmsNotificationRecipient = string | readonly string[]

/** Binary or text attachment metadata for email messages / Метаданные вложения для email-сообщений */
export interface CmsNotificationAttachment {
  /** Attachment file name / Имя файла вложения */
  filename: string
  /** Raw attachment payload / Содержимое вложения */
  content: string | Uint8Array | ArrayBuffer
  /** Optional MIME content type / Необязательный MIME-тип содержимого */
  contentType?: string
}

/** Normalized delivery outcome returned by notification providers and facades / Нормализованный результат отправки уведомления */
export interface CmsNotificationResult {
  /** Whether the message was accepted for delivery / Было ли сообщение принято к отправке */
  sent: boolean
  /** Optional provider message identifier / Необязательный идентификатор сообщения у провайдера */
  id?: string
  /** Optional provider name / Необязательное имя провайдера */
  provider?: string
  /** Optional provider-specific metadata / Необязательные метаданные провайдера */
  metadata?: Record<string, unknown>
}

/** Base fields shared by email and SMS messages / Базовые поля, общие для email и SMS сообщений */
export interface CmsNotificationMessageBase {
  /** Target recipient or recipients / Получатель или список получателей */
  to: CmsNotificationRecipient
  /** Optional sender address or identifier / Необязательный адрес или идентификатор отправителя */
  from?: string
  /** Optional plain-text message body / Необязательный текстовый текст сообщения */
  text?: string
  /** Optional logical notification group (e.g. `'auth:login-code'`) / Необязательная логическая группа уведомления */
  group?: string | null
  /** Optional custom metadata / Необязательные пользовательские метаданные */
  metadata?: Record<string, unknown>
}

/** Email message payload / Данные email-сообщения */
export interface CmsEmailMessage extends CmsNotificationMessageBase {
  /** Email subject line / Тема письма */
  subject: string
  /** Optional HTML message body / Необязательное HTML-тело письма */
  html?: string
  /** Optional carbon-copy recipients / Необязательные получатели копии (CC) */
  cc?: CmsNotificationRecipient
  /** Optional blind carbon-copy recipients / Необязательные получатели скрытой копии (BCC) */
  bcc?: CmsNotificationRecipient
  /** Optional reply-to email address / Необязательный адрес для ответа */
  replyTo?: string
  /** Optional email attachments / Необязательные вложения */
  attachments?: CmsNotificationAttachment[]
}

/** Normalized email payload passed to provider listeners / Нормализованные данные email для провайдера */
export interface CmsEmailNormalizedMessage extends CmsEmailMessage {
  /** Normalized recipient email list / Нормализованный список email получателей */
  to: string[]
  /** Normalized CC email list / Нормализованный список CC */
  cc?: string[]
  /** Normalized BCC email list / Нормализованный список BCC */
  bcc?: string[]
  /** Normalized group identifier / Нормализованный идентификатор группы */
  group?: string
  /** Sanitized metadata object / Очищенный объект метаданных */
  metadata?: Record<string, unknown>
}

/** SMS message payload / Данные SMS-сообщения */
export interface CmsSmsMessage extends CmsNotificationMessageBase {
  /** Plain-text SMS message body / Текст SMS-сообщения */
  text: string
}

/** Normalized SMS payload passed to provider listeners / Нормализованные данные SMS для провайдера */
export interface CmsSmsNormalizedMessage extends CmsSmsMessage {
  /** Normalized E.164 digit-only phone recipient list / Нормализованный список телефонов получателей (цифры E.164) */
  to: string[]
  /** Normalized group identifier / Нормализованный идентификатор группы */
  group?: string
  /** Sanitized metadata object / Очищенный объект метаданных */
  metadata?: Record<string, unknown>
}

/** Callback signature for sending a notification message / Сигнатура функции отправки уведомления */
export type CmsNotificationSendListener<TMessage extends CmsNotificationMessageBase> = (
  message: TMessage
) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void

/** Callback signature for sending email messages / Сигнатура функции отправки email-сообщений */
export type CmsEmailSendListener = CmsNotificationSendListener<CmsEmailNormalizedMessage>

/** Callback signature for sending SMS messages / Сигнатура функции отправки SMS-сообщений */
export type CmsSmsSendListener = CmsNotificationSendListener<CmsSmsNormalizedMessage>

/** Initialization options for a notification channel / Параметры инициализации канала уведомлений */
export interface CmsNotificationInitOptions<TMessage extends CmsNotificationMessageBase> {
  /** Custom delivery handler / Пользовательский обработчик отправки */
  send?: CmsNotificationSendListener<TMessage>
  /** Optional default sender address or identifier / Необязательный отправитель по умолчанию */
  defaultFrom?: string
}

/** Email provider overrides for CMS initialization / Пользовательские настройки email-провайдера для инициализации CMS */
export type CmsEmailInitOptions = CmsNotificationInitOptions<CmsEmailNormalizedMessage>

/** SMS provider overrides for CMS initialization / Пользовательские настройки SMS-провайдера для инициализации CMS */
export type CmsSmsInitOptions = CmsNotificationInitOptions<CmsSmsNormalizedMessage>

/** Shared configuration options for notification provider adapters / Общие параметры конфигурации адаптеров уведомлений */
export interface CmsNotificationProviderOptions extends CmsProviderBaseOptions {
  /** Optional default sender address or identifier / Необязательный отправитель по умолчанию */
  defaultFrom?: string
}

/** Common interface implemented by external notification provider adapters / Общий интерфейс адаптеров внешних провайдеров уведомлений */
export interface CmsNotificationProvider<
  TMessage extends CmsNotificationMessageBase,
  TNormalized extends TMessage = TMessage
> {
  /** Validates, normalizes, and delivers a notification message / Проверяет, нормализует и отправляет сообщение */
  send(message: TMessage): Promise<CmsNotificationResult>
  /** Returns bound init options for `CmsEmail.init()` / `CmsSms.init()` or `initCmsApi()` / Возвращает привязанные параметры для инициализации */
  toInitOptions(): {
    send: CmsNotificationSendListener<TNormalized>
    defaultFrom?: string
  }
}
