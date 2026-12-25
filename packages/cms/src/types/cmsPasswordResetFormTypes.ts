/** Steps supported by `CmsPasswordResetForm` / Шаги, поддерживаемые `CmsPasswordResetForm` */
export enum CmsPasswordResetFormStep {
  /** Contact input step / Шаг ввода контакта */
  request = 'request',
  /** Token or SMS code verification step / Шаг проверки токена или SMS-кода */
  verify = 'verify',
  /** New password confirmation step / Шаг ввода нового пароля */
  confirm = 'confirm',
  /** Final success step / Финальный шаг успеха */
  success = 'success'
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

/** Minimal form ref contract returned by the registered form component / Минимальный контракт ссылки на компонент формы */
export interface CmsPasswordResetFormInstance {
  /** Validates all registered form fields / Проверяет валидность всех зарегистрированных полей формы */
  checkValidity?: () => boolean
}

/** Minimal focusable and validatable field ref contract / Минимальный контракт ссылки на фокусируемое и валидируемое поле */
export interface CmsPasswordResetFormFieldInstance {
  /** Validates the underlying field control / Проверяет валидность элемента управления поля */
  checkValidity?: () => boolean
  /** Focuses the underlying field control / Устанавливает фокус на элемент управления поля */
  toFocus?: () => void
}

/** Exposed focus API for `CmsPasswordResetFormRequest` / Экспортируемый API фокуса `CmsPasswordResetFormRequest` */
export interface CmsPasswordResetFormRequestExpose {
  /** Focuses the active email or phone input / Устанавливает фокус на активное поле email или телефона */
  focusField(): void
}

/** Exposed focus API for `CmsPasswordResetFormVerify` / Экспортируемый API фокуса `CmsPasswordResetFormVerify` */
export interface CmsPasswordResetFormVerifyExpose {
  /** Focuses the email token input / Устанавливает фокус на поле токена email */
  focusToken(): void
  /** Focuses the phone input / Устанавливает фокус на поле телефона */
  focusPhone(): void
  /** Focuses the SMS code input / Устанавливает фокус на поле SMS-кода */
  focusCode(): void
}

/** Exposed focus API for `CmsPasswordResetFormConfirm` / Экспортируемый API фокуса `CmsPasswordResetFormConfirm` */
export interface CmsPasswordResetFormConfirmExpose {
  /** Focuses the new password input / Устанавливает фокус на поле нового пароля */
  focusPassword(): void
  /** Focuses the confirm password input / Устанавливает фокус на поле подтверждения пароля */
  focusPasswordConfirm(): void
}
