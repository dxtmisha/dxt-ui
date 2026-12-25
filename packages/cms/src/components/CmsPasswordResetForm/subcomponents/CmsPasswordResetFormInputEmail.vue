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
  name: 'CmsPasswordResetFormInputEmail'
})

const props = defineProps<{
  /** Step owning this field instance / Шаг, которому принадлежит экземпляр поля */
  step?: CmsPasswordResetFormStep
}>()

const { passwordResetFormLoading } = useCmsPasswordResetForm()
const { passwordResetFormStep } = useCmsPasswordResetFormStep()
const { setPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormEmail,
  updatePasswordResetFormEmail
} = useCmsPasswordResetFormValues()

/** Reactive translation for the email field label / Реактивный перевод подписи поля email */
const translate = useTranslateRef(['cms-password_reset-email'] as const)

/** Target step key for registering this field element / Ключ шага для регистрации элемента поля */
const targetStep = props.step ?? passwordResetFormStep.value

/**
 * Registers or clears the mounted email input outlet for this step.
 *
 * Регистрирует или очищает ссылку на смонтированное поле email для этого шага.
 * @param target Mounted outlet instance or null / Экземпляр outlet или null
 */
const setElement = (target: unknown): void => {
  setPasswordResetFormElement(targetStep, CmsPasswordResetFormField.email, target)
}
</script>

<template>
  <CmsComponentOutlet
    :ref="setElement"
    key="email"
    name="input"
    class="cms-password-reset-form-input-email"
    :props="{
      modelValue: passwordResetFormEmail,
      name: 'email',
      type: 'email',
      label: translate['cms-password_reset-email'],
      autocomplete: 'email',
      disabled: passwordResetFormLoading
    }"
    @update:model-value="updatePasswordResetFormEmail"
  />
</template>

<style lang="scss"></style>
