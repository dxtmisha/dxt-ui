<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormField } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputPasswordConfirm'
})

const { passwordResetLoading } = useCmsPasswordReset()
const { bindPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormPasswordConfirm,
  updatePasswordResetFormPasswordConfirm
} = useCmsPasswordResetFormValues()

/** Reactive translations for the confirm password field / Реактивные переводы поля подтверждения пароля */
const translate = useTranslateRef([
  'cms-password_reset-confirm_password',
  'cms-password_reset-error_password_mismatch'
] as const)

/** Cross-field validation matcher for password confirmation / Конфигурация проверки совпадения паролей */
const matchConfig = computed(() => ({
  name: 'password',
  validationMessage: translate.value['cms-password_reset-error_password_mismatch']
}))

/** Ref callback for the mounted confirm password input outlet / Ref-колбэк для смонтированного поля подтверждения пароля */
const setElement = bindPasswordResetFormElement(CmsPasswordResetFormField.passwordConfirm)
</script>

<template>
  <CmsComponentOutlet
    :ref="setElement"
    key="password-confirm"
    name="input"
    class="cms-password-reset-form__input-password-confirm"
    :props="{
      modelValue: passwordResetFormPasswordConfirm,
      name: 'passwordConfirm',
      type: 'password',
      label: translate['cms-password_reset-confirm_password'],
      autocomplete: 'new-password',
      match: matchConfig,
      required: true,
      disabled: passwordResetLoading
    }"
    @update:model-value="updatePasswordResetFormPasswordConfirm"
  />
</template>

<style lang="scss"></style>
