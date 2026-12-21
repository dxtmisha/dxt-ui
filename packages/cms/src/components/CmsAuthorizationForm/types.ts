import type { VNode } from 'vue'

/** Emitted events for `CmsAuthorizationForm` / События, генерируемые `CmsAuthorizationForm` */
export type CmsAuthorizationFormEmits = {}

/** Named slots for `CmsAuthorizationForm` / Именованные слоты `CmsAuthorizationForm` */
export interface CmsAuthorizationFormSlots {
  /** Optional custom header content / Необязательный пользовательский заголовок */
  header?: () => VNode[]
  /** Optional footer content below the submit button / Необязательный футер под кнопкой отправки */
  footer?: () => VNode[]
}

/** Input props for `CmsAuthorizationForm` / Входные свойства `CmsAuthorizationForm` */
export interface CmsAuthorizationFormProps {
  /** External error message overriding internal request errors / Внешнее сообщение об ошибке */
  errorMessage?: string
}

/** Default prop values for `CmsAuthorizationForm` / Значения свойств по умолчанию для `CmsAuthorizationForm` */
export const CmsAuthorizationFormDefaults: CmsAuthorizationFormProps = {}
