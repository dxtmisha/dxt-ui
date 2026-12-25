<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import {
  CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH,
  useCmsPasswordResetForm
} from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormErrors } from '../../../composables/useCmsPasswordResetFormErrors'
import { useCmsPasswordResetFormStepConfirm } from '../../../composables/useCmsPasswordResetFormStepConfirm'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormField,
  CmsPasswordResetFormStep
} from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormStepConfirm'
})

const emit = defineEmits<{
  /** Emitted once the new password is saved / Событие успешного сохранения нового пароля */
  success: []
}>()

const { passwordResetFormLoading } = useCmsPasswordResetForm()
const { setPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormPassword,
  passwordResetFormPasswordConfirm,
  updatePasswordResetFormPassword,
  updatePasswordResetFormPasswordConfirm
} = useCmsPasswordResetFormValues()
const { passwordResetFormError } = useCmsPasswordResetFormErrors()
const { submitPasswordResetFormStepConfirm } = useCmsPasswordResetFormStepConfirm()

/** Reactive translations for confirm step labels, validation, and errors / Реактивные переводы подписей, валидации и ошибок шага подтверждения */
const translate = useTranslateRef([
  'cms-password_reset-new_password',
  'cms-password_reset-confirm_password',
  'cms-password_reset-submit_confirm',
  'cms-password_reset-error_password_length',
  'cms-password_reset-error_password_mismatch',
  'cms-password_reset-error_confirm'
] as const)

/** Localized error message for the confirm step / Локализованный текст ошибки шага подтверждения */
const errorLabel = computed(() => {
  if (passwordResetFormError.value === CmsPasswordResetFormErrorKey.passwordMismatch) {
    return translate.value['cms-password_reset-error_password_mismatch']
  }

  if (passwordResetFormError.value === CmsPasswordResetFormErrorKey.confirm) {
    return translate.value['cms-password_reset-error_confirm']
  }

  return ''
})

/** Validation messages for the new password input / Сообщения валидации для поля нового пароля */
const passwordValidationCode = computed(() => ({
  tooShort: applyTemplate(
    translate.value['cms-password_reset-error_password_length'],
    { min: CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH }
  )
}))

/** Cross-field validation matcher for password confirmation / Конфигурация проверки совпадения паролей */
const passwordMatchConfig = computed(() => ({
  name: 'password',
  validationMessage: translate.value['cms-password_reset-error_password_mismatch']
}))

/**
 * Registers or clears the mounted new password input outlet.
 *
 * Регистрирует или очищает ссылку на смонтированное поле нового пароля.
 * @param target Mounted outlet instance or null / Экземпляр outlet или null
 */
const setPasswordElement = (target: unknown): void => {
  setPasswordResetFormElement(
    CmsPasswordResetFormStep.confirm,
    CmsPasswordResetFormField.password,
    target
  )
}

/**
 * Registers or clears the mounted confirm password input outlet.
 *
 * Регистрирует или очищает ссылку на смонтированное поле подтверждения пароля.
 * @param target Mounted outlet instance or null / Экземпляр outlet или null
 */
const setPasswordConfirmElement = (target: unknown): void => {
  setPasswordResetFormElement(
    CmsPasswordResetFormStep.confirm,
    CmsPasswordResetFormField.passwordConfirm,
    target
  )
}

/**
 * Submits the new password and notifies the parent form on success.
 *
 * Отправляет новый пароль и уведомляет родительскую форму об успехе.
 */
const onSubmit = async (): Promise<void> => {
  await submitPasswordResetFormStepConfirm(() => emit('success'))
}
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-confirm-step"
  >
    <CmsComponentOutlet
      :ref="setPasswordElement"
      key="password"
      name="input"
      class="cms-password-reset-confirm-step__field"
      :props="{
        modelValue: passwordResetFormPassword,
        name: 'password',
        type: 'password',
        label: translate['cms-password_reset-new_password'],
        autocomplete: 'new-password',
        minlength: CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH,
        validationCode: passwordValidationCode,
        required: true,
        disabled: passwordResetFormLoading
      }"
      @update:model-value="updatePasswordResetFormPassword"
    />

    <CmsComponentOutlet
      :ref="setPasswordConfirmElement"
      key="password-confirm"
      name="input"
      class="cms-password-reset-confirm-step__field"
      :props="{
        modelValue: passwordResetFormPasswordConfirm,
        name: 'passwordConfirm',
        type: 'password',
        label: translate['cms-password_reset-confirm_password'],
        autocomplete: 'new-password',
        match: passwordMatchConfig,
        required: true,
        disabled: passwordResetFormLoading
      }"
      @update:model-value="updatePasswordResetFormPasswordConfirm"
    />

    <CmsPasswordResetFormError :label="errorLabel" />

    <CmsComponentOutlet
      name="actions-block"
      class="cms-password-reset-actions"
    >
      <CmsPasswordResetFormSubmitButton
        :label="translate['cms-password_reset-submit_confirm']"
        @click="onSubmit"
      />
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
