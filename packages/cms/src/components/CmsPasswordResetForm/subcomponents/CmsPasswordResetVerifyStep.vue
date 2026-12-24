<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetSubmitButton from './CmsPasswordResetSubmitButton.vue'
import {
  CMS_PASSWORD_RESET_SMS_CODE_LENGTH,
  useCmsPasswordResetForm
} from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormRequest } from '../../../composables/useCmsPasswordResetFormRequest'
import { useCmsPasswordResetFormVerify } from '../../../composables/useCmsPasswordResetFormVerify'
import type { CmsComponentOutletExpose } from '../../../types/cmsComponentOutletTypes'
import type {
  CmsPasswordResetFormFieldInstance,
  CmsPasswordResetVerifyStepExpose
} from '../../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetVerifyStep'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

const {
  passwordResetFormPhone,
  passwordResetFormRequestSent,
  passwordResetFormResendWait,
  isPasswordResetFormPhoneCodeSent,
  updatePasswordResetFormPhone,
  updatePasswordResetFormPhoneE164,
  resendPasswordResetForm
} = useCmsPasswordResetFormRequest()

const {
  passwordResetFormToken,
  passwordResetFormCode,
  updatePasswordResetFormToken,
  updatePasswordResetFormCode
} = useCmsPasswordResetFormVerify()

/** Reactive translations for verify step notices and field labels / Реактивные переводы уведомлений и подписей полей шага проверки */
const translate = useTranslateRef([
  'cms-password_reset-notice_sent_email',
  'cms-password_reset-notice_sent_sms',
  'cms-password_reset-token',
  'cms-password_reset-phone',
  'cms-password_reset-code',
  'cms-password_reset-submit_verify',
  'cms-password_reset-action_resend',
  'cms-password_reset-action_resend_wait'
] as const)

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

defineExpose<CmsPasswordResetVerifyStepExpose>({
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
      v-if="passwordResetFormRequestSent || isPasswordResetFormPhoneCodeSent"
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
        v-if="!isPasswordResetFormPhoneCodeSent"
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

    <CmsComponentOutlet
      name="actions-block"
      class="cms-password-reset-actions"
    >
      <CmsPasswordResetSubmitButton :label="translate['cms-password_reset-submit_verify']" />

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
