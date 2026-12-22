import type { ErrorCenterCauseList } from '@dxtmisha/functional-basic'

/** Error group name for CMS SMS notification operations / Имя группы ошибок для операций отправки SMS в CMS */
export const CMS_SMS_ERROR_GROUP = 'cms-sms'

/**
 * Error cause definitions for CMS SMS providers and facade operations.
 *
 * Список описаний причин ошибок для SMS-провайдеров и фасада CMS.
 */
export const cmsSmsErrorCauseList: ErrorCenterCauseList = [
  // SMS provider configuration is missing or invalid / Отсутствует или некорректна конфигурация SMS-провайдера
  {
    group: CMS_SMS_ERROR_GROUP,
    code: 'config',
    label: 'SMS Configuration Error',
    message: 'Invalid or incomplete SMS provider configuration.'
  },
  // Recipient phone number is invalid / Некорректный номер телефона получателя
  {
    group: CMS_SMS_ERROR_GROUP,
    code: 'invalidRecipient',
    label: 'Invalid SMS Recipient',
    message: 'A valid phone number recipient is required.'
  },
  // SMS text body is missing or empty / Текст SMS-сообщения отсутствует или пуст
  {
    group: CMS_SMS_ERROR_GROUP,
    code: 'invalidMessage',
    label: 'Invalid SMS Message',
    message: 'SMS message requires a non-empty text body.'
  },
  // Failed to deliver an SMS via the provider / Ошибка отправки SMS через провайдера
  {
    group: CMS_SMS_ERROR_GROUP,
    code: 'send',
    label: 'SMS Send Error',
    message: 'Failed to send SMS message.'
  }
]
