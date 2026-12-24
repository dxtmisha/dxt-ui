<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'
import {
  CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH,
  useCmsPasswordResetForm
} from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormConfirm } from '../../../composables/useCmsPasswordResetFormConfirm'
import type { CmsComponentOutletExpose } from '../../../types/cmsComponentOutletTypes'
import {
  CmsPasswordResetFormErrorKey,
  type CmsPasswordResetFormConfirmExpose,
  type CmsPasswordResetFormFieldInstance
} from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormConfirm'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()

const {
  passwordResetFormPassword,
  passwordResetFormPasswordConfirm,
  passwordResetFormConfirmError,
  passwordResetFormConfirmErrorKey,
  updatePasswordResetFormPassword,
  updatePasswordResetFormPasswordConfirm
} = useCmsPasswordResetFormConfirm()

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
  if (!passwordResetFormConfirmError.value) {
    return ''
  }

  if (passwordResetFormConfirmErrorKey.value === CmsPasswordResetFormErrorKey.passwordMismatch) {
    return translate.value['cms-password_reset-error_password_mismatch']
  }

  if (passwordResetFormConfirmErrorKey.value === CmsPasswordResetFormErrorKey.confirm) {
    return translate.value['cms-password_reset-error_confirm']
  }

  return ''
})

/** Template ref to the new password input outlet / Ссылка на поле нового пароля */
const passwordElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('passwordElement')
/** Template ref to the confirm password input outlet / Ссылка на поле подтверждения пароля */
const passwordConfirmElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('passwordConfirmElement')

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
 * Focuses the new password input.
 *
 * Устанавливает фокус на поле нового пароля.
 */
const focusPassword = (): void => {
  passwordElement.value?.getElement()?.toFocus?.()
}

/**
 * Focuses the password confirmation input.
 *
 * Устанавливает фокус на поле подтверждения пароля.
 */
const focusPasswordConfirm = (): void => {
  passwordConfirmElement.value?.getElement()?.toFocus?.()
}

defineExpose<CmsPasswordResetFormConfirmExpose>({
  focusPassword,
  focusPasswordConfirm
})
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-confirm-step"
  >
    <CmsComponentOutlet
      ref="passwordElement"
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
      ref="passwordConfirmElement"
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
      <CmsPasswordResetFormSubmitButton :label="translate['cms-password_reset-submit_confirm']" />
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
