<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormErrors } from '../../../composables/useCmsPasswordResetFormErrors'
import { useCmsPasswordResetFormStepRequest } from '../../../composables/useCmsPasswordResetFormStepRequest'
import { useCmsPasswordResetFormStepVerify } from '../../../composables/useCmsPasswordResetFormStepVerify'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputCode from './CmsPasswordResetFormInputCode.vue'
import CmsPasswordResetFormInputToken from './CmsPasswordResetFormInputToken.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep
} from '../../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormStepVerifySent'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

const { passwordResetFormError } = useCmsPasswordResetFormErrors()

const {
  passwordResetFormStepRequestResendWait,
  resendPasswordResetFormStepRequest
} = useCmsPasswordResetFormStepRequest()

const { passwordResetFormPhone } = useCmsPasswordResetFormValues()

const { submitPasswordResetFormStepVerify } = useCmsPasswordResetFormStepVerify()

/** Reactive translations for sent verify step notices, actions, and errors / Реактивные переводы уведомлений, действий и ошибок шага проверки после отправки */
const translate = useTranslateRef([
  'cms-password_reset-notice_sent_email',
  'cms-password_reset-notice_sent_sms',
  'cms-password_reset-submit_verify',
  'cms-password_reset-action_resend',
  'cms-password_reset-action_resend_wait',
  'cms-password_reset-error_verify',
  'cms-password_reset-error_request',
  'cms-password_reset-error_resend_locked'
] as const)

/** Localized error message for the sent verify step / Локализованный текст ошибки шага проверки после отправки */
const errorLabel = computed(() => {
  if (passwordResetFormError.value === CmsPasswordResetFormErrorKey.verify) {
    return translate.value['cms-password_reset-error_verify']
  }

  if (
    passwordResetFormError.value === CmsPasswordResetFormErrorKey.resendLocked
    && passwordResetFormStepRequestResendWait.value
  ) {
    return applyTemplate(
      translate.value['cms-password_reset-error_resend_locked'],
      { time: passwordResetFormStepRequestResendWait.value }
    )
  }

  if (passwordResetFormError.value === CmsPasswordResetFormErrorKey.request) {
    return translate.value['cms-password_reset-error_request']
  }

  return ''
})

/** Resend link label, with the countdown while locked / Подпись ссылки повтора, с отсчётом во время блокировки */
const resendLabel = computed(() => (
  passwordResetFormStepRequestResendWait.value
    ? applyTemplate(translate.value['cms-password_reset-action_resend_wait'], { time: passwordResetFormStepRequestResendWait.value })
    : translate.value['cms-password_reset-action_resend']
))

/** Confirmation notice shown after reset instructions are requested / Уведомление об отправке инструкций сброса */
const noticeSentLabel = computed(() => (
  passwordResetFormChannel.value === CmsPasswordResetChannel.email
    ? translate.value['cms-password_reset-notice_sent_email']
    : applyTemplate(
        translate.value['cms-password_reset-notice_sent_sms'],
        // The isolate keeps the number left-to-right inside RTL text / Изоляция сохраняет порядок цифр номера в RTL-тексте
        { phone: `\u2066${passwordResetFormPhone.value}\u2069` }
      )
))
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-verify-step"
  >
    <CmsComponentOutlet
      name="alert-info"
      class="cms-password-reset-verify-step__notice"
      role="status"
      aria-live="polite"
      :props="{
        label: noticeSentLabel
      }"
    />

    <CmsPasswordResetFormInputToken
      v-if="passwordResetFormChannel === CmsPasswordResetChannel.email"
      :step="CmsPasswordResetFormStep.verifySent"
    />
    <CmsPasswordResetFormInputCode
      v-else
      :step="CmsPasswordResetFormStep.verifySent"
    />

    <CmsPasswordResetFormError :label="errorLabel" />

    <CmsPasswordResetFormSubmitButton
      :label="translate['cms-password_reset-submit_verify']"
      @click="submitPasswordResetFormStepVerify"
    />
    <CmsComponentOutlet
      name="link"
      class="cms-password-reset-actions__resend"
      :props="{
        label: resendLabel,
        disabled: passwordResetFormLoading || Boolean(passwordResetFormStepRequestResendWait)
      }"
      @click="resendPasswordResetFormStepRequest"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
