<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormField } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputToken'
})

const { passwordResetLoading } = useCmsPasswordReset()
const { bindPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormToken,
  updatePasswordResetFormToken
} = useCmsPasswordResetFormValues()

/** Reactive translation for the email token field label / Реактивный перевод подписи поля токена */
const translate = useTranslateRef(['cms-password_reset-token'] as const)

/** Ref callback for the mounted email token input outlet / Ref-колбэк для смонтированного поля токена */
const setElement = bindPasswordResetFormElement(CmsPasswordResetFormField.token)
</script>

<template>
  <CmsComponentOutlet
    :ref="setElement"
    key="token"
    name="input"
    class="cms-password-reset-form__input-token"
    :props="{
      modelValue: passwordResetFormToken,
      name: 'token',
      type: 'text',
      label: translate['cms-password_reset-token'],
      autocomplete: 'one-time-code',
      disabled: passwordResetLoading
    }"
    @update:model-value="updatePasswordResetFormToken"
  />
</template>

<style lang="scss"></style>
