import { ref, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'

import { CmsPasswordResetFormStep } from '../types/cmsPasswordResetFormTypes'

/** Ordered list of password reset flow steps / Упорядоченный список шагов сброса пароля */
const STEP_ORDER: readonly CmsPasswordResetFormStep[] = [
  CmsPasswordResetFormStep.request,
  CmsPasswordResetFormStep.verify,
  CmsPasswordResetFormStep.confirm,
  CmsPasswordResetFormStep.success
]

/** Return contract for `useCmsPasswordResetFormStep` / Возвращаемый контракт `useCmsPasswordResetFormStep` */
export interface UseCmsPasswordResetFormStepReturn {
  /** Current step of the password reset flow / Текущий шаг сценария сброса пароля */
  passwordResetFormStep: Ref<CmsPasswordResetFormStep>
  /** Advances to the next step / Переводит на следующий шаг */
  nextPasswordResetFormStep(): void
  /** Returns to the previous step / Возвращает на предыдущий шаг */
  prevPasswordResetFormStep(): void
  /** Switches to the specified step / Переводит на указанный шаг */
  setPasswordResetFormStep(step: CmsPasswordResetFormStep): void
}

/** Internal provide/inject singleton for password reset form step state / Внутренний provide/inject-синглтон состояния шагов формы сброса пароля */
const useCmsPasswordResetFormStepItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormStepReturn => {
  /** Current step of the reset flow / Текущий шаг сценария сброса */
  const step = ref<CmsPasswordResetFormStep>(CmsPasswordResetFormStep.request)

  /**
   * Advances to the next step if one exists.
   *
   * Переводит на следующий шаг, если он существует.
   */
  const next = (): void => {
    const index = STEP_ORDER.indexOf(step.value)
    const nextStep = STEP_ORDER[index + 1]

    if (nextStep) {
      step.value = nextStep
    }
  }

  /**
   * Returns to the previous step if one exists.
   *
   * Возвращает на предыдущий шаг, если он существует.
   */
  const prev = (): void => {
    const index = STEP_ORDER.indexOf(step.value)
    const prevStep = STEP_ORDER[index - 1]

    if (prevStep) {
      step.value = prevStep
    }
  }

  /**
   * Switches to the specified step.
   *
   * Переводит на указанный шаг.
   * @param nextStep Target step / Целевой шаг
   */
  const set = (nextStep: CmsPasswordResetFormStep): void => {
    step.value = nextStep
  }

  return {
    passwordResetFormStep: step,
    nextPasswordResetFormStep: next,
    prevPasswordResetFormStep: prev,
    setPasswordResetFormStep: set
  }
})

/**
 * Manages the active step and step transitions for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Управляет активным шагом и переходами между шагами `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Read-only step state and transition helpers / Текущий шаг (только чтение) и методы переходов
 */
export const useCmsPasswordResetFormStep = (): ReturnType<typeof useCmsPasswordResetFormStepItem> => useCmsPasswordResetFormStepItem()
