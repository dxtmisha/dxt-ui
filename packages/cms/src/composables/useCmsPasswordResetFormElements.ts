import { executeUseProvide } from '@dxtmisha/functional'

import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'

import type { CmsComponentOutletExpose } from '../types/cmsComponentOutletTypes'
import {
  CmsPasswordResetFormField,
  CmsPasswordResetFormStep,
  type CmsPasswordResetFormFieldInstance
} from '../types/cmsPasswordResetFormTypes'

/** Per-step map of mounted field outlet refs / Карта смонтированных ссылок полей для одного шага */
type StepElementMap = Partial<Record<CmsPasswordResetFormField, CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>>

/** Return contract for `useCmsPasswordResetFormElements` / Возвращаемый контракт `useCmsPasswordResetFormElements` */
export interface UseCmsPasswordResetFormElementsReturn {
  /** Registers or clears a field outlet ref for the given step / Регистрирует или очищает ссылку на поле для указанного шага */
  setPasswordResetFormElement(
    step: CmsPasswordResetFormStep,
    field: CmsPasswordResetFormField,
    target: unknown
  ): void
  /** Returns the underlying field instance for the given or active step / Возвращает экземпляр поля для указанного или активного шага */
  getPasswordResetFormElement(
    field: CmsPasswordResetFormField,
    step?: CmsPasswordResetFormStep
  ): CmsPasswordResetFormFieldInstance | undefined
  /** Validates a field directly through its component instance / Проверяет валидность поля напрямую через экземпляр компонента */
  checkPasswordResetFormElementValidity(
    field: CmsPasswordResetFormField,
    step?: CmsPasswordResetFormStep
  ): boolean
  /** Focuses a field for the given or active step / Устанавливает фокус на поле для указанного или активного шага */
  focusPasswordResetFormElement(
    field: CmsPasswordResetFormField,
    step?: CmsPasswordResetFormStep
  ): void
}

/** Internal provide/inject singleton storing per-step field outlet refs / Внутренний provide/inject-синглтон ссылок элементов полей по шагам */
const useCmsPasswordResetFormElementsItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormElementsReturn => {
  const { passwordResetFormStep } = useCmsPasswordResetFormStep()

  /** Field outlet refs isolated per step / Ссылки на элементы полей, изолированные по шагам */
  const elements: Record<CmsPasswordResetFormStep, StepElementMap> = {
    [CmsPasswordResetFormStep.request]: {},
    [CmsPasswordResetFormStep.verifySent]: {},
    [CmsPasswordResetFormStep.verifyCode]: {},
    [CmsPasswordResetFormStep.confirm]: {},
    [CmsPasswordResetFormStep.success]: {}
  }

  /**
   * Registers or clears a mounted field outlet ref for the specified step.
   *
   * Регистрирует или очищает ссылку на смонтированное поле для указанного шага.
   * @param step Step owning the mounted field / Шаг, которому принадлежит поле
   * @param field Field identifier / Идентификатор поля
   * @param target Mounted outlet instance or null / Экземпляр outlet или null
   */
  const setElement = (
    step: CmsPasswordResetFormStep,
    field: CmsPasswordResetFormField,
    target: unknown
  ): void => {
    elements[step][field] = (target ?? undefined) as CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance> | undefined
  }

  /**
   * Returns the underlying field component instance for the specified or active step.
   *
   * Возвращает экземпляр компонента поля для указанного или активного шага.
   * @param field Field identifier / Идентификатор поля
   * @param step Target step (defaults to active step) / Целевой шаг (по умолчанию активный)
   * @returns Underlying field instance or undefined / Экземпляр поля или undefined
   */
  const getElement = (
    field: CmsPasswordResetFormField,
    step: CmsPasswordResetFormStep = passwordResetFormStep.value
  ): CmsPasswordResetFormFieldInstance | undefined => {
    return elements[step][field]?.getElement()
  }

  /**
   * Validates the field directly through its component instance.
   *
   * Проверяет валидность поля напрямую через экземпляр компонента.
   * @param field Field identifier / Идентификатор поля
   * @param step Target step (defaults to active step) / Целевой шаг (по умолчанию активный)
   * @returns Whether the field passes validation / Проходит ли поле валидацию
   */
  const checkValidity = (
    field: CmsPasswordResetFormField,
    step?: CmsPasswordResetFormStep
  ): boolean => {
    return getElement(field, step)?.checkValidity?.() !== false
  }

  /**
   * Focuses the field for the specified or active step.
   *
   * Устанавливает фокус на поле для указанного или активного шага.
   * @param field Field identifier / Идентификатор поля
   * @param step Target step (defaults to active step) / Целевой шаг (по умолчанию активный)
   */
  const focus = (
    field: CmsPasswordResetFormField,
    step?: CmsPasswordResetFormStep
  ): void => {
    getElement(field, step)?.toFocus?.()
  }

  return {
    setPasswordResetFormElement: setElement,
    getPasswordResetFormElement: getElement,
    checkPasswordResetFormElementValidity: checkValidity,
    focusPasswordResetFormElement: focus
  }
})

/**
 * Manages per-step field outlet refs, direct validation, and focus for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Управляет ссылками на элементы полей по шагам, прямой валидацией и фокусом для `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Per-step element registration, validation, and focus helpers / Методы регистрации, валидации и фокуса элементов по шагам
 */
export const useCmsPasswordResetFormElements = (): ReturnType<typeof useCmsPasswordResetFormElementsItem> => useCmsPasswordResetFormElementsItem()
