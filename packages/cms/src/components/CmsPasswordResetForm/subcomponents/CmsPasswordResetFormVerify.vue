<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'
import {
  CMS_PASSWORD_RESET_SMS_CODE_LENGTH,
  useCmsPasswordResetForm
} from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormRequest } from '../../../composables/useCmsPasswordResetFormRequest'
import { useCmsPasswordResetFormRequestPhone } from '../../../composables/useCmsPasswordResetFormRequestPhone'
import { useCmsPasswordResetFormVerify } from '../../../composables/useCmsPasswordResetFormVerify'
import type { CmsComponentOutletExpose } from '../../../types/cmsComponentOutletTypes'
import {
  CmsPasswordResetFormErrorKey,
  type CmsPasswordResetFormFieldInstance,
  type CmsPasswordResetFormVerifyExpose
} from '../../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormVerify'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

const {
  passwordResetFormRequestSent,
  passwordResetFormResendWait,
  passwordResetFormRequestError,
  resendPasswordResetForm
} = useCmsPasswordResetFormRequest()

const {
  passwordResetFormPhone,
  updatePasswordResetFormPhone,
  updatePasswordResetFormPhoneE164
} = useCmsPasswordResetFormRequestPhone()

const {
  passwordResetFormToken,
  passwordResetFormCode,
  passwordResetFormVerifyError,
  passwordResetFormVerifyErrorKey,
  updatePasswordResetFormToken,
  updatePasswordResetFormCode
} = useCmsPasswordResetFormVerify()

/** Reactive translations for verify step notices, field labels, and errors / Реактивные переводы уведомлений, подписей полей и ошибок шага проверки */
const translate = useTranslateRef([
  'cms-password_reset-notice_sent_email',
  'cms-password_reset-notice_sent_sms',
  'cms-password_reset-token',
  'cms-password_reset-phone',
  'cms-password_reset-code',
  'cms-password_reset-submit_verify',
  'cms-password_reset-action_resend',
  'cms-password_reset-action_resend_wait',
  'cms-password_reset-error_verify',
  'cms-password_reset-error_request',
  'cms-password_reset-error_resend_locked'
] as const)

/** Localized error message for the verify step / Локализованный текст ошибки шага проверки */
const errorLabel = computed(() => {
  if (
    passwordResetFormVerifyError.value
    && passwordResetFormVerifyErrorKey.value === CmsPasswordResetFormErrorKey.verify
  ) {
    return translate.value['cms-password_reset-error_verify']
  }

  if (passwordResetFormRequestError.value) {
    if (passwordResetFormResendWait.value) {
      return applyTemplate(
        translate.value['cms-password_reset-error_resend_locked'],
        { time: passwordResetFormResendWait.value }
      )
    }

    return translate.value['cms-password_reset-error_request']
  }

  return ''
})

/** Resend link label, with the countdown while locked / Подпись ссылки повтора, с отсчётом во время блокировки */
const resendLabel = computed(() => (
  passwordResetFormResendWait.value
    ? applyTemplate(translate.value['cms-password_reset-action_resend_wait'], { time: passwordResetFormResendWait.value })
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

/** Template ref to the email token input outlet / Ссылка на поле токена сброса */
const tokenElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('tokenElement')
/** Template ref to the phone input outlet / Ссылка на поле телефона */
const phoneElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('phoneElement')
/** Template ref to the SMS code input outlet / Ссылка на поле SMS-кода */
const codeElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('codeElement')

/**
 * Focuses the email reset token input.
 *
 * Устанавливает фокус на поле токена сброса email.
 */
const focusToken = (): void => {
  tokenElement.value?.getElement()?.toFocus?.()
}

/**
 * Focuses the phone input.
 *
 * Устанавливает фокус на поле телефона.
 */
const focusPhone = (): void => {
  phoneElement.value?.getElement()?.toFocus?.()
}

/**
 * Focuses the SMS verification code input.
 *
 * Устанавливает фокус на поле SMS-кода подтверждения.
 */
const focusCode = (): void => {
  codeElement.value?.getElement()?.toFocus?.()
}

defineExpose<CmsPasswordResetFormVerifyExpose>({
  focusToken,
  focusPhone,
  focusCode
})
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-verify-step"
  >
    <CmsComponentOutlet
      v-if="passwordResetFormRequestSent"
      name="alert-info"
      class="cms-password-reset-verify-step__notice"
      role="status"
      aria-live="polite"
      :props="{
        label: noticeSentLabel
      }"
    />

    <CmsComponentOutlet
      v-if="passwordResetFormChannel === CmsPasswordResetChannel.email"
      ref="tokenElement"
      key="token"
      name="input"
      class="cms-password-reset-verify-step__field"
      :props="{
        modelValue: passwordResetFormToken,
        name: 'token',
        type: 'text',
        label: translate['cms-password_reset-token'],
        autocomplete: 'one-time-code',
        required: true,
        disabled: passwordResetFormLoading
      }"
      @update:model-value="updatePasswordResetFormToken"
    />

    <template v-else>
      <CmsComponentOutlet
        v-if="!passwordResetFormRequestSent"
        ref="phoneElement"
        key="phone-verify"
        name="input-phone"
        class="cms-password-reset-verify-step__field"
        :props="{
          modelValue: passwordResetFormPhone,
          name: 'phone',
          label: translate['cms-password_reset-phone'],
          autocomplete: 'tel',
          required: true,
          disabled: passwordResetFormLoading
        }"
        @update:model-value="updatePasswordResetFormPhone"
        @update:e164="updatePasswordResetFormPhoneE164"
      />

      <CmsComponentOutlet
        ref="codeElement"
        key="code"
        name="input-code"
        class="cms-password-reset-verify-step__field"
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

    <CmsPasswordResetFormError :label="errorLabel" />

    <CmsComponentOutlet
      name="actions-block"
      class="cms-password-reset-actions"
    >
      <CmsPasswordResetFormSubmitButton :label="translate['cms-password_reset-submit_verify']" />

      <CmsComponentOutlet
        name="link"
        class="cms-password-reset-actions__resend"
        :props="{
          label: resendLabel,
          disabled: passwordResetFormLoading || Boolean(passwordResetFormResendWait)
        }"
        @click="resendPasswordResetForm"
      />
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
