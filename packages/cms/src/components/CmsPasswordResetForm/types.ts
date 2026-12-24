import type { CmsPasswordResetChannel } from '../../types/cmsPasswordResetTypes'
import type { CmsPasswordResetFormStep } from '../../composables/useCmsPasswordResetForm'

/** Emitted events for `CmsPasswordResetForm` / События, генерируемые `CmsPasswordResetForm` */
export type CmsPasswordResetFormEmits = {}

/** Available slots for `CmsPasswordResetForm` / Доступные слоты `CmsPasswordResetForm` */
export interface CmsPasswordResetFormSlots {}

/** Input props for `CmsPasswordResetForm` / Входные свойства `CmsPasswordResetForm` */
export interface CmsPasswordResetFormProps {
  /** Forces the displayed step; every change switches the slide / Принудительно задаёт шаг; каждое изменение переключает слайд */
  step?: CmsPasswordResetFormStep
}

/** Default prop values for `CmsPasswordResetForm` / Значения свойств по умолчанию для `CmsPasswordResetForm` */
export const CmsPasswordResetFormDefaults: CmsPasswordResetFormProps = {}

/** Steps that display the form action bar / Шаги, отображающие панель действий формы */
export type CmsPasswordResetActionsStep = Exclude<CmsPasswordResetFormStep, 'success'>

/** Input props for `CmsPasswordResetRequestStep` / Входные свойства `CmsPasswordResetRequestStep` */
export interface CmsPasswordResetRequestStepProps {
  /** Active delivery channel / Активный канал доставки */
  channel: CmsPasswordResetChannel
  /** Email input value / Значение поля email */
  email: string
  /** Formatted phone input value / Отформатированное значение поля телефона */
  phone: string
  /** Whether a request is currently running / Выполняется ли сейчас запрос */
  loading: boolean
  /** Localized email field label / Локализованная подпись поля email */
  emailLabel: string
  /** Localized phone field label / Локализованная подпись поля телефона */
  phoneLabel: string
}

/** Emitted events for `CmsPasswordResetRequestStep` / События `CmsPasswordResetRequestStep` */
export type CmsPasswordResetRequestStepEmits = {
  /** Emitted when email value changes / Событие изменения email */
  'update:email': [value: unknown]
  /** Emitted when formatted phone value changes / Событие изменения телефона */
  'update:phone': [value: unknown]
  /** Emitted when normalized E.164 phone value changes / Событие изменения E.164 телефона */
  'update:phoneE164': [value: unknown]
}

/** Input props for `CmsPasswordResetVerifyStep` / Входные свойства `CmsPasswordResetVerifyStep` */
export interface CmsPasswordResetVerifyStepProps {
  /** Active delivery channel / Активный канал доставки */
  channel: CmsPasswordResetChannel
  /** Formatted phone input value / Отформатированное значение поля телефона */
  phone: string
  /** Email reset token value / Значение токена сброса email */
  token: string
  /** SMS verification code value / Значение SMS-кода подтверждения */
  code: string
  /** Expected SMS OTP code length / Ожидаемая длина SMS-кода */
  codeLength: number
  /** Whether a request is currently running / Выполняется ли сейчас запрос */
  loading: boolean
  /** Whether reset instructions were accepted on the latest request / Были ли инструкции сброса приняты */
  requestSent: boolean
  /** Whether the SMS code was already sent to this phone, which hides the phone field / Отправлен ли уже SMS-код на этот номер — тогда поле телефона скрыто */
  phoneCodeSent?: boolean
  /** Localized confirmation notice label / Локализованный текст уведомления об отправке */
  noticeSentLabel: string
  /** Localized email token field label / Локализованная подпись поля токена */
  tokenLabel: string
  /** Localized phone field label / Локализованная подпись поля телефона */
  phoneLabel: string
  /** Localized SMS code field label / Локализованная подпись поля SMS-кода */
  codeLabel: string
}

/** Emitted events for `CmsPasswordResetVerifyStep` / События `CmsPasswordResetVerifyStep` */
export type CmsPasswordResetVerifyStepEmits = {
  /** Emitted when formatted phone value changes / Событие изменения телефона */
  'update:phone': [value: unknown]
  /** Emitted when normalized E.164 phone value changes / Событие изменения E.164 телефона */
  'update:phoneE164': [value: unknown]
  /** Emitted when email reset token changes / Событие изменения токена сброса */
  'update:token': [value: unknown]
  /** Emitted when SMS code changes / Событие изменения SMS-кода */
  'update:code': [value: unknown]
}

/** Input props for `CmsPasswordResetConfirmStep` / Входные свойства `CmsPasswordResetConfirmStep` */
export interface CmsPasswordResetConfirmStepProps {
  /** New password input value / Значение нового пароля */
  password: string
  /** Password confirmation input value / Значение подтверждения пароля */
  passwordConfirm: string
  /** Minimum allowed password length / Минимально допустимая длина пароля */
  passwordMinLength: number
  /** Whether a request is currently running / Выполняется ли сейчас запрос */
  loading: boolean
  /** Localized new password field label / Локализованная подпись поля нового пароля */
  passwordLabel: string
  /** Localized confirm password field label / Локализованная подпись поля подтверждения пароля */
  passwordConfirmLabel: string
  /** Localized validation message for short password / Локализованная ошибка короткого пароля */
  passwordMinLengthMessage: string
  /** Localized validation message for password mismatch / Локализованная ошибка несовпадения паролей */
  passwordMismatchMessage: string
}

/** Emitted events for `CmsPasswordResetConfirmStep` / События `CmsPasswordResetConfirmStep` */
export type CmsPasswordResetConfirmStepEmits = {
  /** Emitted when new password changes / Событие изменения нового пароля */
  'update:password': [value: unknown]
  /** Emitted when password confirmation changes / Событие изменения подтверждения пароля */
  'update:passwordConfirm': [value: unknown]
}

/** Input props for `CmsPasswordResetSuccessStep` / Входные свойства `CmsPasswordResetSuccessStep` */
export interface CmsPasswordResetSuccessStepProps {
  /** Localized success alert label / Локализованный текст уведомления об успехе */
  successLabel: string
  /** Localized button label to restart reset flow / Локализованная подпись кнопки повторного сброса */
  startOverLabel: string
  /** Whether a request is currently running / Выполняется ли сейчас запрос */
  loading: boolean
}

/** Emitted events for `CmsPasswordResetSuccessStep` / События `CmsPasswordResetSuccessStep` */
export type CmsPasswordResetSuccessStepEmits = {
  /** Emitted when user restarts the reset flow / Событие перезапуска сценария сброса */
  'start-over': []
}

/** Input props for `CmsPasswordResetActions` / Входные свойства `CmsPasswordResetActions` */
export interface CmsPasswordResetActionsProps {
  /** Active form step displaying action buttons / Активный шаг формы с кнопками действий */
  step: CmsPasswordResetActionsStep
  /** Localized primary submit button label / Локализованная подпись основной кнопки отправки */
  submitLabel: string
  /** Localized direct verify jump button label / Локализованная подпись кнопки перехода к вводу кода */
  haveCodeLabel: string
  /** Localized resend button label / Локализованная подпись кнопки повторной отправки */
  resendLabel: string
  /** Whether resending is temporarily locked / Заблокирована ли повторная отправка */
  resendDisabled?: boolean
  /** Whether a request is currently running / Выполняется ли сейчас запрос */
  loading: boolean
}

/** Emitted events for `CmsPasswordResetActions` / События `CmsPasswordResetActions` */
export type CmsPasswordResetActionsEmits = {
  /** Emitted when user chooses to enter an existing token or code / Событие перехода к вводу существующего токена или кода */
  'open-verify': []
  /** Emitted when user requests resending instructions / Событие повторной отправки инструкций */
  'resend': []
}
