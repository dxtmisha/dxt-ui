<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormField } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputEmail'
})

const { passwordResetLoading } = useCmsPasswordReset()
const { bindPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormEmail,
  updatePasswordResetFormEmail
} = useCmsPasswordResetFormValues()

/** Reactive translation for the email field label / Реактивный перевод подписи поля email */
const translate = useTranslateRef(['cms-password_reset-email'] as const)

/** Ref callback for the mounted email input outlet / Ref-колбэк для смонтированного поля email */
const setElement = bindPasswordResetFormElement(CmsPasswordResetFormField.email)
</script>

<template>
  <CmsComponentOutlet
    :ref="setElement"
    key="email"
    name="input"
    class="cms-password-reset-form__input-email"
    :props="{
      modelValue: passwordResetFormEmail,
      name: 'email',
      type: 'email',
      label: translate['cms-password_reset-email'],
      autocomplete: 'email',
      disabled: passwordResetLoading
    }"
    @update:model-value="updatePasswordResetFormEmail"
  />
</template>

<style lang="scss"></style>
