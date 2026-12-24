<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'

defineOptions({
  name: 'CmsPasswordResetActions'
})

const {
  passwordResetFormResendWait,
  passwordResetFormLoading,
  isPasswordResetFormRequestStep,
  isPasswordResetFormVerifyStep,
  openPasswordResetFormVerify,
  resendPasswordResetForm
} = useCmsPasswordResetForm()

/** Reactive translations for form action buttons and links / Реактивные переводы кнопок и ссылок действий формы */
const translate = useTranslateRef([
  'cms-password_reset-submit_request',
  'cms-password_reset-submit_verify',
  'cms-password_reset-submit_confirm',
  'cms-password_reset-action_have_code',
  'cms-password_reset-action_resend',
  'cms-password_reset-action_resend_wait'
] as const)

/** Submit button label matching the active step / Подпись кнопки отправки для текущего шага */
const submitLabel = computed(() => {
  if (isPasswordResetFormRequestStep.value) {
    return translate.value['cms-password_reset-submit_request']
  }

  if (isPasswordResetFormVerifyStep.value) {
    return translate.value['cms-password_reset-submit_verify']
  }

  return translate.value['cms-password_reset-submit_confirm']
})

/** Resend link label, with the countdown while locked / Подпись ссылки повтора, с отсчётом во время блокировки */
const resendLabel = computed(() => (
  passwordResetFormResendWait.value
    ? applyTemplate(translate.value['cms-password_reset-action_resend_wait'], { time: passwordResetFormResendWait.value })
    : translate.value['cms-password_reset-action_resend']
))
</script>

<template>
  <CmsComponentOutlet
    name="actions-block"
    class="cms-password-reset-actions"
  >
    <CmsComponentOutlet
      name="button"
      class="cms-password-reset-actions__submit"
      :props="{
        type: 'submit',
        label: submitLabel,
        loading: passwordResetFormLoading
      }"
    />

    <CmsComponentOutlet
      v-if="isPasswordResetFormRequestStep"
      name="link"
      class="cms-password-reset-actions__have-code"
      :props="{
        label: translate['cms-password_reset-action_have_code'],
        disabled: passwordResetFormLoading
      }"
      @click="openPasswordResetFormVerify"
    />

    <CmsComponentOutlet
      v-if="isPasswordResetFormVerifyStep"
      name="link"
      class="cms-password-reset-actions__resend"
      :props="{
        label: resendLabel,
        disabled: passwordResetFormLoading || Boolean(passwordResetFormResendWait)
      }"
      @click="resendPasswordResetForm"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
