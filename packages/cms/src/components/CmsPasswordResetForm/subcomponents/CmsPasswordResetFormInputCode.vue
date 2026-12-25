<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetFormElements'
import { CMS_PASSWORD_RESET_SMS_CODE_LENGTH } from '../../../composables/useCmsPasswordResetFormInputCode'
import { useCmsPasswordResetFormStep } from '../../../composables/useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import {
  CmsPasswordResetFormField,
  type CmsPasswordResetFormStep
} from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputCode'
})

const props = defineProps<{
  /** Step owning this field instance / Шаг, которому принадлежит экземпляр поля */
  step?: CmsPasswordResetFormStep
}>()

const { passwordResetFormLoading } = useCmsPasswordResetForm()
const { passwordResetFormStep } = useCmsPasswordResetFormStep()
const { setPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormCode,
  updatePasswordResetFormCode
} = useCmsPasswordResetFormValues()

/** Reactive translation for the SMS code field label / Реактивный перевод подписи поля SMS-кода */
const translate = useTranslateRef(['cms-password_reset-code'] as const)

/** Target step key for registering this field element / Ключ шага для регистрации элемента поля */
const targetStep = props.step ?? passwordResetFormStep.value

/**
 * Registers or clears the mounted SMS code input outlet for this step.
 *
 * Регистрирует или очищает ссылку на смонтированное поле SMS-кода для этого шага.
 * @param target Mounted outlet instance or null / Экземпляр outlet или null
 */
const setElement = (target: unknown): void => {
  setPasswordResetFormElement(targetStep, CmsPasswordResetFormField.code, target)
}
</script>

<template>
  <CmsComponentOutlet
    :ref="setElement"
    key="code"
    name="input-code"
    class="cms-password-reset-form-input-code"
    :props="{
      modelValue: passwordResetFormCode,
      name: 'code',
      length: CMS_PASSWORD_RESET_SMS_CODE_LENGTH,
      label: translate['cms-password_reset-code'],
      autocomplete: 'one-time-code',
      inputMode: 'numeric',
      disabled: passwordResetFormLoading
    }"
    @update:model-value="updatePasswordResetFormCode"
  />
</template>

<style lang="scss"></style>
