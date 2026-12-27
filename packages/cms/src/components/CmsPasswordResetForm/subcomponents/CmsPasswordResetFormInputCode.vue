<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetFormElements'
import { CMS_PASSWORD_RESET_SMS_CODE_LENGTH } from '../../../composables/useCmsPasswordResetFormInputCode'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormField } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputCode'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()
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
