import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormElements } from './useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormErrors } from './useCmsPasswordResetFormErrors'
import { useCmsPasswordResetFormInputCode } from './useCmsPasswordResetFormInputCode'
import { useCmsPasswordResetFormInputEmail } from './useCmsPasswordResetFormInputEmail'
import { useCmsPasswordResetFormInputPhone } from './useCmsPasswordResetFormInputPhone'
import { useCmsPasswordResetFormInputToken } from './useCmsPasswordResetFormInputToken'
import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormStepConfirm } from './useCmsPasswordResetFormStepConfirm'
import { useCmsPasswordResetFormStepRequest } from './useCmsPasswordResetFormStepRequest'
import { useCmsPasswordResetFormStepVerify } from './useCmsPasswordResetFormStepVerify'
import { useCmsPasswordResetFormSubmit } from './useCmsPasswordResetFormSubmit'
import { useCmsPasswordResetFormValues } from './useCmsPasswordResetFormValues'

/**
 * Initializes all provide/inject composables of `CmsPasswordResetForm` for the current component subtree.
 * Call it once in the root component `setup()` before reading any `useCmsPasswordResetForm*` state.
 *
 * Инициализирует все provide/inject-composables формы `CmsPasswordResetForm` для поддерева текущего компонента.
 * Вызывается один раз в `setup()` корневого компонента до чтения любого состояния `useCmsPasswordResetForm*`.
 */
export const useCmsPasswordResetForm = (): void => {
  useCmsPasswordResetFormStep()
  useCmsPasswordResetFormChannel()
  useCmsPasswordResetFormValues()
  useCmsPasswordResetFormElements()
  useCmsPasswordResetFormErrors()
  useCmsPasswordResetFormInputEmail()
  useCmsPasswordResetFormInputPhone()
  useCmsPasswordResetFormInputToken()
  useCmsPasswordResetFormInputCode()
  useCmsPasswordResetFormStepRequest()
  useCmsPasswordResetFormStepVerify()
  useCmsPasswordResetFormStepConfirm()
  useCmsPasswordResetFormSubmit()
}
