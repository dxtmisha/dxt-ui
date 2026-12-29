/** Active views supported by `CmsAuthorization` / Активные экраны, поддерживаемые `CmsAuthorization` */
export enum CmsAuthorizationMode {
  /** Sign-in form view / Экран формы входа */
  authorization = 'authorization',
  /** Password reset form view / Экран формы сброса пароля */
  passwordReset = 'passwordReset'
}

/** Emitted events for `CmsAuthorization` / События, генерируемые `CmsAuthorization` */
export type CmsAuthorizationEmits = {
  /** Emitted when the active view changes / Событие изменения активного экрана */
  'update:mode': [mode: CmsAuthorizationMode]
  /** Emitted once a new password is saved via `CmsPasswordResetForm` / Событие успешного сохранения нового пароля через `CmsPasswordResetForm` */
  'password-reset-success': []
}

/** Available slots for `CmsAuthorization` / Доступные слоты `CmsAuthorization` */
export interface CmsAuthorizationSlots {}

/** Input props for `CmsAuthorization` / Входные свойства `CmsAuthorization` */
export interface CmsAuthorizationProps {
  /** Forces the active view (`authorization` or `passwordReset`); every change switches the slide / Принудительно задаёт активный экран (`authorization` или `passwordReset`); каждое изменение переключает слайд */
  mode?: CmsAuthorizationMode
}

/** Default prop values for `CmsAuthorization` / Значения свойств по умолчанию для `CmsAuthorization` */
export const CmsAuthorizationDefaults: CmsAuthorizationProps = {}
