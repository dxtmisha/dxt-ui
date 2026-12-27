<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormElements'
import { CMS_PASSWORD_RESET_SMS_CODE_LENGTH } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormInputCode'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormField } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputCode'
})

const { passwordResetLoading } = useCmsPasswordReset()
const { bindPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormCode,
  updatePasswordResetFormCode
} = useCmsPasswordResetFormValues()

/** Reactive translation for the SMS code field label / Реактивный перевод подписи поля SMS-кода */
const translate = useTranslateRef(['cms-password_reset-code'] as const)

/** Ref callback for the mounted SMS code input outlet / Ref-колбэк для смонтированного поля SMS-кода */
const setElement = bindPasswordResetFormElement(CmsPasswordResetFormField.code)
</script>

<template>
  <CmsComponentOutlet
    :ref="setElement"
    key="code"
    name="input-code"
    class="cms-password-reset-form__input-code"
    :props="{
      modelValue: passwordResetFormCode,
      name: 'code',
      length: CMS_PASSWORD_RESET_SMS_CODE_LENGTH,
      label: translate['cms-password_reset-code'],
      autocomplete: 'one-time-code',
      inputMode: 'numeric',
      disabled: passwordResetLoading
    }"
    @update:model-value="updatePasswordResetFormCode"
  />
</template>

<style lang="scss"></style>
