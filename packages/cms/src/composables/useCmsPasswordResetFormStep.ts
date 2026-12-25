import { computed, ref, type ComputedRef, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from './useCmsPasswordResetForm'

import { CmsPasswordResetFormStep } from '../types/cmsPasswordResetFormTypes'

/** Return contract for `useCmsPasswordResetFormStep` / Возвращаемый контракт `useCmsPasswordResetFormStep` */
export interface UseCmsPasswordResetFormStepReturn {
  /** Current step of the password reset flow / Текущий шаг сценария сброса пароля */
  passwordResetFormStep: Ref<CmsPasswordResetFormStep>
  /** Whether the active step is one of the verification steps (`verifySent` or `verifyCode`) / Является ли текущий шаг одним из шагов проверки (`verifySent` или `verifyCode`) */
  isPasswordResetFormStepVerify: ComputedRef<boolean>
  /** Advances to the next step / Переводит на следующий шаг */
  nextPasswordResetFormStep(): void
  /** Returns to the first step (`request`) / Возвращает на первый шаг (`request`) */
  prevPasswordResetFormStep(): void
  /** Switches to the specified step / Переводит на указанный шаг */
  setPasswordResetFormStep(step: CmsPasswordResetFormStep): void
  /** Switches directly to the manual verification step (`verifyCode`) when no request is running / Переводит на шаг ручного ввода кода (`verifyCode`), если нет активного запроса */
  openPasswordResetFormStepVerifyCode(): void
}

/** Internal provide/inject singleton for password reset form step state / Внутренний provide/inject-синглтон состояния шагов формы сброса пароля */
const useCmsPasswordResetFormStepItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormStepReturn => {
  const { passwordResetFormLoading } = useCmsPasswordResetForm()

  /** Current step of the reset flow / Текущий шаг сценария сброса */
  const step = ref<CmsPasswordResetFormStep>(CmsPasswordResetFormStep.request)

  /** Whether the current step is a verification step / Является ли текущий шаг шагом проверки */
  const isVerify = computed(() => (
    step.value === CmsPasswordResetFormStep.verifySent
    || step.value === CmsPasswordResetFormStep.verifyCode
  ))

  /**
   * Switches to the specified step.
   *
   * Переводит на указанный шаг.
   * @param nextStep Target step / Целевой шаг
   */
  const set = (nextStep: CmsPasswordResetFormStep): void => {
    step.value = nextStep
  }

  /**
   * Advances to the next step if one exists.
   *
   * Переводит на следующий шаг, если он существует.
   */
  const next = (): void => {
    if (step.value === CmsPasswordResetFormStep.request) {
      set(CmsPasswordResetFormStep.verifySent)
      return
    }

    if (isVerify.value) {
      set(CmsPasswordResetFormStep.confirm)
      return
    }

    if (step.value === CmsPasswordResetFormStep.confirm) {
      set(CmsPasswordResetFormStep.success)
    }
  }

  /**
   * Returns to the first step (`request`).
   *
   * Возвращает на первый шаг (`request`).
   */
  const prev = (): void => {
    set(CmsPasswordResetFormStep.request)
  }

  /**
   * Switches directly to the manual verification step when no request is running.
   *
   * Переводит на шаг ручного ввода кода, если сейчас нет активного запроса.
   */
  const openVerifyCode = (): void => {
    if (!passwordResetFormLoading.value) {
      set(CmsPasswordResetFormStep.verifyCode)
    }
  }

  return {
    passwordResetFormStep: step,
    isPasswordResetFormStepVerify: isVerify,
    nextPasswordResetFormStep: next,
    prevPasswordResetFormStep: prev,
    setPasswordResetFormStep: set,
    openPasswordResetFormStepVerifyCode: openVerifyCode
  }
})

/**
 * Manages the active step and step transitions for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Управляет активным шагом и переходами между шагами `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Read-only step state and transition helpers / Текущий шаг (только чтение) и методы переходов
 */
export const useCmsPasswordResetFormStep = (): ReturnType<typeof useCmsPasswordResetFormStepItem> => useCmsPasswordResetFormStepItem()
