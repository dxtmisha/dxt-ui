<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormStep } from '../../../composables/useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import {
  CmsPasswordResetFormField,
  type CmsPasswordResetFormStep
} from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputToken'
})

const props = defineProps<{
  /** Step owning this field instance / Шаг, которому принадлежит экземпляр поля */
  step?: CmsPasswordResetFormStep
}>()

const { passwordResetFormLoading } = useCmsPasswordResetForm()
const { passwordResetFormStep } = useCmsPasswordResetFormStep()
const { setPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormToken,
  updatePasswordResetFormToken
} = useCmsPasswordResetFormValues()

/** Reactive translation for the email token field label / Реактивный перевод подписи поля токена */
const translate = useTranslateRef(['cms-password_reset-token'] as const)

/** Target step key for registering this field element / Ключ шага для регистрации элемента поля */
const targetStep = props.step ?? passwordResetFormStep.value

/**
 * Registers or clears the mounted email token input outlet for this step.
 *
 * Регистрирует или очищает ссылку на смонтированное поле токена для этого шага.
 * @param target Mounted outlet instance or null / Экземпляр outlet или null
 */
const setElement = (target: unknown): void => {
  setPasswordResetFormElement(targetStep, CmsPasswordResetFormField.token, target)
}
</script>

<template>
  <CmsComponentOutlet
    :ref="setElement"
    key="token"
    name="input"
    class="cms-password-reset-form-input-token"
    :props="{
      modelValue: passwordResetFormToken,
      name: 'token',
      type: 'text',
      label: translate['cms-password_reset-token'],
      autocomplete: 'one-time-code',
      disabled: passwordResetFormLoading
    }"
    @update:model-value="updatePasswordResetFormToken"
  />
</template>

<style lang="scss"></style>
