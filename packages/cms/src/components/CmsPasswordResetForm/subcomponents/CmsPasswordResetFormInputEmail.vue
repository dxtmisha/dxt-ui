<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormField } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputEmail'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()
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
