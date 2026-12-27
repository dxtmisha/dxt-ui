<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormElements'
import { CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormStepConfirm'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormField } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputPassword'
})

const { passwordResetLoading } = useCmsPasswordReset()
const { bindPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormPassword,
  updatePasswordResetFormPassword
} = useCmsPasswordResetFormValues()

/** Reactive translations for the new password field / Реактивные переводы поля нового пароля */
const translate = useTranslateRef([
  'cms-password_reset-new_password',
  'cms-password_reset-error_password_length'
] as const)

/** Validation messages for the new password input / Сообщения валидации для поля нового пароля */
const validationCode = computed(() => ({
  tooShort: applyTemplate(
    translate.value['cms-password_reset-error_password_length'],
    { min: CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH }
  )
}))

/** Ref callback for the mounted new password input outlet / Ref-колбэк для смонтированного поля нового пароля */
const setElement = bindPasswordResetFormElement(CmsPasswordResetFormField.password)
</script>

<template>
  <CmsComponentOutlet
    :ref="setElement"
    key="password"
    name="input"
    class="cms-password-reset-form__input-password"
    :props="{
      modelValue: passwordResetFormPassword,
      name: 'password',
      type: 'password',
      label: translate['cms-password_reset-new_password'],
      autocomplete: 'new-password',
      minlength: CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH,
      validationCode,
      required: true,
      disabled: passwordResetLoading
    }"
    @update:model-value="updatePasswordResetFormPassword"
  />
</template>

<style lang="scss"></style>
