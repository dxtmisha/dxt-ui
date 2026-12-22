import type { ErrorCenterCauseList } from '@dxtmisha/functional-basic'

/** Error group name for CMS email notification operations / Имя группы ошибок для операций отправки email в CMS */
export const CMS_EMAIL_ERROR_GROUP = 'cms-email'

/**
 * Error cause definitions for CMS email providers and facade operations.
 *
 * Список описаний причин ошибок для email-провайдеров и фасада CMS.
 */
export const cmsEmailErrorCauseList: ErrorCenterCauseList = [
  // Email provider configuration is missing or invalid / Отсутствует или некорректна конфигурация email-провайдера
  {
    group: CMS_EMAIL_ERROR_GROUP,
    code: 'config',
    label: 'Email Configuration Error',
    message: 'Invalid or incomplete email provider configuration.'
  },
  // Recipient, sender, or copy email address is invalid / Некорректный email получателя, отправителя или копии
  {
    group: CMS_EMAIL_ERROR_GROUP,
    code: 'invalidRecipient',
    label: 'Invalid Email Recipient',
    message: 'A valid email recipient address is required.'
  },
  // Email subject or body is missing / Отсутствует тема или тело email-сообщения
  {
    group: CMS_EMAIL_ERROR_GROUP,
    code: 'invalidMessage',
    label: 'Invalid Email Message',
    message: 'Email message requires a non-empty subject and body (text or html).'
  },
  // Failed to deliver an email via the provider / Ошибка отправки email через провайдера
  {
    group: CMS_EMAIL_ERROR_GROUP,
    code: 'send',
    label: 'Email Send Error',
    message: 'Failed to send email message.'
  }
]
