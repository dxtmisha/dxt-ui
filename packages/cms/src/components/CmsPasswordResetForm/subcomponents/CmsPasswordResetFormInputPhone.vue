<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormField } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputPhone'
})

const { passwordResetLoading } = useCmsPasswordReset()
const { bindPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormPhone,
  updatePasswordResetFormPhone,
  updatePasswordResetFormPhoneE164
} = useCmsPasswordResetFormValues()

/** Reactive translation for the phone field label / Реактивный перевод подписи поля телефона */
const translate = useTranslateRef(['cms-password_reset-phone'] as const)

/** Ref callback for the mounted phone input outlet / Ref-колбэк для смонтированного поля телефона */
const setElement = bindPasswordResetFormElement(CmsPasswordResetFormField.phone)
</script>

<template>
  <CmsComponentOutlet
    :ref="setElement"
    key="phone"
    name="input-phone"
    class="cms-password-reset-form__input-phone"
    :props="{
      modelValue: passwordResetFormPhone,
      name: 'phone',
      label: translate['cms-password_reset-phone'],
      autocomplete: 'tel',
      disabled: passwordResetLoading
    }"
    @update:model-value="updatePasswordResetFormPhone"
    @update:e164="updatePasswordResetFormPhoneE164"
  />
</template>

<style lang="scss"></style>
