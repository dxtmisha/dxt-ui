/** Steps supported by `CmsPasswordResetForm` / Шаги, поддерживаемые `CmsPasswordResetForm` */
export enum CmsPasswordResetFormStep {
  /** Contact input step / Шаг ввода контакта */
  request = 'request',
  /** Verification step after sending reset instructions / Шаг проверки после отправки инструкций сброса */
  verifySent = 'verifySent',
  /** Verification step when the user already has a code or token / Шаг проверки, когда у пользователя уже есть код или токен */
  verifyCode = 'verifyCode',
  /** New password confirmation step / Шаг ввода нового пароля */
  confirm = 'confirm',
  /** Final success step / Финальный шаг успеха */
  success = 'success'
}

/** Input fields managed by `CmsPasswordResetForm` / Поля ввода формы `CmsPasswordResetForm` */
export enum CmsPasswordResetFormField {
  /** Email address input / Поле email */
  email = 'email',
  /** Phone number input / Поле телефона */
  phone = 'phone',
  /** Email reset token input / Поле токена сброса email */
  token = 'token',
  /** SMS verification code input / Поле SMS-кода подтверждения */
  code = 'code',
  /** New password input / Поле нового пароля */
  password = 'password',
  /** Confirm password input / Поле подтверждения пароля */
  passwordConfirm = 'passwordConfirm'
}

/** Translation keys for form-level error messages / Ключи переводов для сообщений об ошибках формы */
export enum CmsPasswordResetFormErrorKey {
  /** Failed to request reset instructions / Ошибка запроса инструкций сброса */
  request = 'cms-password_reset-error_request',
  /** Failed to verify token or code / Ошибка проверки токена или кода */
  verify = 'cms-password_reset-error_verify',
  /** Failed to save the new password / Ошибка сохранения нового пароля */
  confirm = 'cms-password_reset-error_confirm',
  /** Password confirmation mismatch / Несовпадение подтверждения пароля */
  passwordMismatch = 'cms-password_reset-error_password_mismatch',
  /** Resend action is temporarily locked / Повторная отправка временно заблокирована */
  resendLocked = 'cms-password_reset-error_resend_locked'
}

/** Minimal focusable and validatable field ref contract / Минимальный контракт ссылки на фокусируемое и валидируемое поле */
export interface CmsPasswordResetFormFieldInstance {
  /** Validates the underlying field control / Проверяет валидность элемента управления поля */
  checkValidity?: () => boolean
  /** Focuses the underlying field control / Устанавливает фокус на элемент управления поля */
  toFocus?: () => void
}
