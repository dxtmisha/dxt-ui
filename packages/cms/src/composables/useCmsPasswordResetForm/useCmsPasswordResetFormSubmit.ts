import { executeUseProvide } from '@dxtmisha/functional'

import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormStepConfirm } from './useCmsPasswordResetFormStepConfirm'
import { useCmsPasswordResetFormStepRequest } from './useCmsPasswordResetFormStepRequest'
import { useCmsPasswordResetFormStepVerify } from './useCmsPasswordResetFormStepVerify'

import { CmsPasswordResetFormStep } from '../../types/user/cmsPasswordResetFormTypes'

/** Return contract for `useCmsPasswordResetFormSubmit` / Возвращаемый контракт `useCmsPasswordResetFormSubmit` */
export interface UseCmsPasswordResetFormSubmitReturn {
  /** Submits the currently active step / Отправляет текущий активный шаг */
  submitPasswordResetForm(): Promise<void>
}

/** Internal provide/inject singleton for submitting the active step / Внутренний provide/inject-синглтон отправки активного шага */
const useCmsPasswordResetFormSubmitItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormSubmitReturn => {
  const { isPasswordResetFormChannelAvailable } = useCmsPasswordResetFormChannel()
  const { passwordResetFormStep } = useCmsPasswordResetFormStep()
  const { submitPasswordResetFormStepRequest } = useCmsPasswordResetFormStepRequest()
  const { submitPasswordResetFormStepVerify } = useCmsPasswordResetFormStepVerify()
  const { submitPasswordResetFormStepConfirm } = useCmsPasswordResetFormStepConfirm()

  /**
   * Submits the currently active step; the `success` step has nothing to submit.
   *
   * Отправляет текущий активный шаг; на шаге `success` отправлять нечего.
   */
  const submit = async (): Promise<void> => {
    if (!isPasswordResetFormChannelAvailable) {
      return
    }

    switch (passwordResetFormStep.value) {
      case CmsPasswordResetFormStep.request:
        await submitPasswordResetFormStepRequest()
        break

      case CmsPasswordResetFormStep.verifySent:
      case CmsPasswordResetFormStep.verifyCode:
        await submitPasswordResetFormStepVerify()
        break

      case CmsPasswordResetFormStep.confirm:
        await submitPasswordResetFormStepConfirm()
        break
    }
  }

  return {
    submitPasswordResetForm: submit
  }
})

/**
 * Submits the active step of `CmsPasswordResetForm` via `executeUseProvide`,
 * so the form `submit` event (button click or Enter) is handled in one place.
 *
 * Отправляет активный шаг `CmsPasswordResetForm` через `executeUseProvide`,
 * чтобы событие `submit` формы (клик по кнопке или Enter) обрабатывалось в одном месте.
 * @returns Active step submit handler / Обработчик отправки активного шага
 */
export const useCmsPasswordResetFormSubmit = (): ReturnType<typeof useCmsPasswordResetFormSubmitItem> => useCmsPasswordResetFormSubmitItem()
