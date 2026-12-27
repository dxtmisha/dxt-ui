import { executeUseProvide } from '@dxtmisha/functional'

import type { CmsComponentOutletExpose } from '../../types/cmsComponentOutletTypes'
import type {
  CmsPasswordResetFormField,
  CmsPasswordResetFormFieldInstance
} from '../../types/cmsPasswordResetFormTypes'

/** Map of mounted field outlet refs / Карта смонтированных ссылок полей */
type FieldElementMap = Partial<Record<CmsPasswordResetFormField, CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>>

/** Return contract for `useCmsPasswordResetFormElements` / Возвращаемый контракт `useCmsPasswordResetFormElements` */
export interface UseCmsPasswordResetFormElementsReturn {
  /** Creates a Vue template ref callback that registers and safely clears a field outlet / Создаёт ref-колбэк Vue для регистрации и безопасной очистки поля */
  bindPasswordResetFormElement(field: CmsPasswordResetFormField): (target: unknown) => void
  /** Returns the underlying field instance / Возвращает экземпляр поля */
  getPasswordResetFormElement(field: CmsPasswordResetFormField): CmsPasswordResetFormFieldInstance | undefined
  /** Validates a field directly through its component instance / Проверяет валидность поля напрямую через экземпляр компонента */
  checkPasswordResetFormElementValidity(field: CmsPasswordResetFormField): boolean
  /** Focuses a field / Устанавливает фокус на поле */
  focusPasswordResetFormElement(field: CmsPasswordResetFormField): void
}

/** Internal provide/inject singleton storing mounted field outlet refs / Внутренний provide/inject-синглтон ссылок смонтированных полей */
const useCmsPasswordResetFormElementsItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormElementsReturn => {
  /** Mounted field outlet refs / Ссылки на смонтированные элементы полей */
  const elements: FieldElementMap = {}

  /**
   * Creates a ref callback for a field outlet. On unmount (`null`), clears the slot
   * only if it still points to the same instance, preventing transitions from wiping a newly mounted field.
   *
   * Создаёт ref-колбэк для поля. При размонтировании (`null`) очищает ячейку
   * только если в ней всё ещё хранится этот же экземпляр, не затирая новое поле при переходах.
   * @param field Field identifier / Идентификатор поля
   * @returns Vue ref callback / Ref-колбэк Vue
   */
  const bindElement = (field: CmsPasswordResetFormField): (target: unknown) => void => {
    let current: CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance> | undefined

    return (target: unknown): void => {
      if (target) {
        current = target as CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>
        elements[field] = current
      } else if (current && elements[field] === current) {
        delete elements[field]
        current = undefined
      }
    }
  }

  /**
   * Returns the underlying field component instance.
   *
   * Возвращает экземпляр компонента поля.
   * @param field Field identifier / Идентификатор поля
   * @returns Underlying field instance or undefined / Экземпляр поля или undefined
   */
  const getElement = (
    field: CmsPasswordResetFormField
  ): CmsPasswordResetFormFieldInstance | undefined => {
    return elements[field]?.getElement()
  }

  /**
   * Validates the field directly through its component instance.
   *
   * Проверяет валидность поля напрямую через экземпляр компонента.
   * @param field Field identifier / Идентификатор поля
   * @returns Whether the field passes validation / Проходит ли поле валидацию
   */
  const checkValidity = (field: CmsPasswordResetFormField): boolean => {
    return getElement(field)?.checkValidity?.() !== false
  }

  /**
   * Focuses the field.
   *
   * Устанавливает фокус на поле.
   * @param field Field identifier / Идентификатор поля
   */
  const focus = (field: CmsPasswordResetFormField): void => {
    getElement(field)?.toFocus?.()
  }

  return {
    bindPasswordResetFormElement: bindElement,
    getPasswordResetFormElement: getElement,
    checkPasswordResetFormElementValidity: checkValidity,
    focusPasswordResetFormElement: focus
  }
})

/**
 * Manages mounted field outlet refs, direct validation, and focus for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Управляет ссылками на смонтированные поля, прямой валидацией и фокусом для `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Field element binding, validation, and focus helpers / Методы привязки, валидации и фокуса элементов полей
 */
export const useCmsPasswordResetFormElements = (): ReturnType<typeof useCmsPasswordResetFormElementsItem> => useCmsPasswordResetFormElementsItem()
