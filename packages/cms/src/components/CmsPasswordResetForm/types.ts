import type { CmsPasswordResetFormStep } from '../../types/cmsPasswordResetFormTypes'

/** Emitted events for `CmsPasswordResetForm` / События, генерируемые `CmsPasswordResetForm` */
export type CmsPasswordResetFormEmits = {
  /** Emitted once the new password is saved / Событие успешного сохранения нового пароля */
  success: []
  /** Emitted when the user leaves the form from the first or the success step / Событие выхода из формы с первого шага или шага успеха */
  back: []
}

/** Available slots for `CmsPasswordResetForm` / Доступные слоты `CmsPasswordResetForm` */
export interface CmsPasswordResetFormSlots {}

/** Input props for `CmsPasswordResetForm` / Входные свойства `CmsPasswordResetForm` */
export interface CmsPasswordResetFormProps {
  /** Forces the displayed step; every change switches the slide / Принудительно задаёт шаг; каждое изменение переключает слайд */
  step?: CmsPasswordResetFormStep
}

/** Default prop values for `CmsPasswordResetForm` / Значения свойств по умолчанию для `CmsPasswordResetForm` */
export const CmsPasswordResetFormDefaults: CmsPasswordResetFormProps = {}

/** Emitted events for `CmsPasswordResetSuccessStep` / События `CmsPasswordResetSuccessStep` */
export type CmsPasswordResetSuccessStepEmits = {
  /** Emitted when user restarts the reset flow / Событие перезапуска сценария сброса */
  'start-over': []
}
