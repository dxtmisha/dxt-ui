<script setup lang="ts">
import { computed, watch } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import CmsComponentOutlet from '../CmsComponentOutlet.vue'
import CmsPasswordResetActions from './subcomponents/CmsPasswordResetActions.vue'
import CmsPasswordResetConfirmStep from './subcomponents/CmsPasswordResetConfirmStep.vue'
import CmsPasswordResetRequestStep from './subcomponents/CmsPasswordResetRequestStep.vue'
import CmsPasswordResetSuccessStep from './subcomponents/CmsPasswordResetSuccessStep.vue'
import CmsPasswordResetVerifyStep from './subcomponents/CmsPasswordResetVerifyStep.vue'
import {
  CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH,
  CMS_PASSWORD_RESET_SMS_CODE_LENGTH,
  useCmsPasswordResetForm
} from '../../composables/useCmsPasswordResetForm'
import {
  CmsPasswordResetFormDefaults,
  type CmsPasswordResetActionsStep,
  type CmsPasswordResetFormEmits,
  type CmsPasswordResetFormProps,
  type CmsPasswordResetFormSlots
} from './types'

defineOptions({
  name: 'CmsPasswordResetForm'
})

const props = withDefaults(defineProps<CmsPasswordResetFormProps>(), CmsPasswordResetFormDefaults)
defineEmits<CmsPasswordResetFormEmits>()
defineSlots<CmsPasswordResetFormSlots>()

/** Reactive translations for all password reset form labels, hints, and feedback messages / Реактивные переводы подписей, подсказок и сообщений формы сброса пароля */
const translate = useTranslateRef([
  'cms-password_reset-title',
  'cms-password_reset-description_request',
  'cms-password_reset-description_verify_email',
  'cms-password_reset-description_verify_sms',
  'cms-password_reset-description_confirm',
  'cms-password_reset-description_success',
  'cms-password_reset-channel_aria',
  'cms-password_reset-channel_email',
  'cms-password_reset-channel_sms',
  'cms-password_reset-email',
  'cms-password_reset-phone',
  'cms-password_reset-token',
  'cms-password_reset-code',
  'cms-password_reset-new_password',
  'cms-password_reset-confirm_password',
  'cms-password_reset-error_password_mismatch',
  'cms-password_reset-error_password_length',
  'cms-password_reset-submit_request',
  'cms-password_reset-submit_verify',
  'cms-password_reset-submit_confirm',
  'cms-password_reset-action_have_code',
  'cms-password_reset-action_resend',
  'cms-password_reset-action_resend_wait',
  'cms-password_reset-action_back',
  'cms-password_reset-action_start_over',
  'cms-password_reset-notice_sent_email',
  'cms-password_reset-notice_sent_sms',
  'cms-password_reset-success',
  'cms-password_reset-error_request',
  'cms-password_reset-error_resend_locked',
  'cms-password_reset-error_verify',
  'cms-password_reset-error_confirm'
] as const)

const {
  passwordResetFormStep,
  passwordResetFormChannel,
  passwordResetFormEmail,
  passwordResetFormPhone,
  passwordResetFormToken,
  passwordResetFormCode,
  passwordResetFormPassword,
  passwordResetFormPasswordConfirm,
  passwordResetFormError,
  passwordResetFormErrorKey,
  passwordResetFormRequestSent,
  passwordResetFormResendWait,
  isPasswordResetFormPhoneCodeSent,
  passwordResetFormLoading,
  isPasswordResetFormEmailChannel,
  isPasswordResetFormRequestStep,
  isPasswordResetFormVerifyStep,
  isPasswordResetFormConfirmStep,
  updatePasswordResetFormChannel,
  updatePasswordResetFormEmail,
  updatePasswordResetFormPhone,
  updatePasswordResetFormPhoneE164,
  updatePasswordResetFormToken,
  updatePasswordResetFormCode,
  updatePasswordResetFormPassword,
  updatePasswordResetFormPasswordConfirm,
  openPasswordResetFormVerify,
  forcePasswordResetFormStep,
  goBackPasswordResetForm,
  resendPasswordResetForm,
  resetPasswordResetForm,
  submitPasswordResetForm
} = useCmsPasswordResetForm()

watch(
  () => props.step,
  (step) => {
    if (step) {
      forcePasswordResetFormStep(step)
    }
  },
  { immediate: true }
)

/** Localized channel switcher items / Локализованные элементы переключателя каналов */
const channelList = computed(() => [
  {
    label: translate.value['cms-password_reset-channel_email'],
    value: 'email',
    disabled: passwordResetFormLoading.value
  },
  {
    label: translate.value['cms-password_reset-channel_sms'],
    value: 'sms',
    disabled: passwordResetFormLoading.value
  }
])

/** Supporting section description matching the active step and channel / Описание секции для текущего шага и канала */
const sectionDescription = computed(() => {
  if (isPasswordResetFormRequestStep.value) {
    return translate.value['cms-password_reset-description_request']
  }

  if (isPasswordResetFormVerifyStep.value) {
    return isPasswordResetFormEmailChannel.value
      ? translate.value['cms-password_reset-description_verify_email']
      : translate.value['cms-password_reset-description_verify_sms']
  }

  if (isPasswordResetFormConfirmStep.value) {
    return translate.value['cms-password_reset-description_confirm']
  }

  return translate.value['cms-password_reset-description_success']
})

/** Confirmation notice shown after reset instructions are requested / Уведомление об отправке инструкций сброса */
const noticeSentLabel = computed(() => (
  isPasswordResetFormEmailChannel.value
    ? translate.value['cms-password_reset-notice_sent_email']
    : applyTemplate(
        translate.value['cms-password_reset-notice_sent_sms'],
        // The isolate keeps the number left-to-right inside RTL text / Изоляция сохраняет порядок цифр номера в RTL-тексте
        { phone: `\u2066${passwordResetFormPhone.value}\u2069` }
      )
))

/** Resend link label, with the countdown while locked / Подпись ссылки повтора, с отсчётом во время блокировки */
const resendLabel = computed(() => (
  passwordResetFormResendWait.value
    ? applyTemplate(translate.value['cms-password_reset-action_resend_wait'], { time: passwordResetFormResendWait.value })
    : translate.value['cms-password_reset-action_resend']
))

/** Error banner label / Текст баннера ошибки */
const errorLabel = computed(() => applyTemplate(
  translate.value[passwordResetFormErrorKey.value],
  { time: passwordResetFormResendWait.value }
))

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

/** Active step narrowed for `CmsPasswordResetActions` / Активный шаг для `CmsPasswordResetActions` */
const activeActionsStep = computed<CmsPasswordResetActionsStep | undefined>(() => (
  passwordResetFormStep.value === 'success' ? undefined : passwordResetFormStep.value
))

/** Localized minimum password length error template / Локализованное сообщение о минимальной длине пароля */
const passwordMinLengthMessage = computed(() => applyTemplate(
  translate.value['cms-password_reset-error_password_length'],
  { min: CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH }
))
</script>

<template>
  <CmsComponentOutlet
    ref="formElement"
    name="form"
    class="cms-password-reset-form"
    @submit="submitPasswordResetForm"
  >
    <CmsComponentOutlet
      v-if="isPasswordResetFormVerifyStep || isPasswordResetFormConfirmStep"
      name="link"
      class="cms-password-reset-form__back"
      :props="{
        label: translate['cms-password_reset-action_back'],
        disabled: passwordResetFormLoading
      }"
      @click="goBackPasswordResetForm"
    />

    <CmsComponentOutlet
      name="section"
      :props="{
        label: translate['cms-password_reset-title'],
        description: sectionDescription
      }"
    >
      <CmsComponentOutlet
        v-if="isPasswordResetFormRequestStep"
        name="segment-control"
        class="cms-password-reset-form__channel"
        :aria-label="translate['cms-password_reset-channel_aria']"
        :props="{
          selected: passwordResetFormChannel,
          list: channelList
        }"
        @update:selected="updatePasswordResetFormChannel"
      />

      <CmsComponentOutlet
        name="motion-axis"
        class="cms-password-reset-form__steps"
        :props="{
          selected: passwordResetFormStep,
          axis: 'x',
          direction: 'auto',
          animationHeight: true
        }"
      >
        <template #request>
          <CmsPasswordResetRequestStep
            ref="requestStepElement"
            :channel="passwordResetFormChannel"
            :email="passwordResetFormEmail"
            :phone="passwordResetFormPhone"
            :loading="passwordResetFormLoading"
            :email-label="translate['cms-password_reset-email']"
            :phone-label="translate['cms-password_reset-phone']"
            @update:email="updatePasswordResetFormEmail"
            @update:phone="updatePasswordResetFormPhone"
            @update:phone-e164="updatePasswordResetFormPhoneE164"
          />
        </template>

        <template #verify>
          <CmsPasswordResetVerifyStep
            ref="verifyStepElement"
            :channel="passwordResetFormChannel"
            :phone="passwordResetFormPhone"
            :token="passwordResetFormToken"
            :code="passwordResetFormCode"
            :code-length="CMS_PASSWORD_RESET_SMS_CODE_LENGTH"
            :loading="passwordResetFormLoading"
            :request-sent="passwordResetFormRequestSent"
            :phone-code-sent="isPasswordResetFormPhoneCodeSent"
            :notice-sent-label="noticeSentLabel"
            :token-label="translate['cms-password_reset-token']"
            :phone-label="translate['cms-password_reset-phone']"
            :code-label="translate['cms-password_reset-code']"
            @update:phone="updatePasswordResetFormPhone"
            @update:phone-e164="updatePasswordResetFormPhoneE164"
            @update:token="updatePasswordResetFormToken"
            @update:code="updatePasswordResetFormCode"
          />
        </template>

        <template #confirm>
          <CmsPasswordResetConfirmStep
            ref="confirmStepElement"
            :password="passwordResetFormPassword"
            :password-confirm="passwordResetFormPasswordConfirm"
            :password-min-length="CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH"
            :loading="passwordResetFormLoading"
            :password-label="translate['cms-password_reset-new_password']"
            :password-confirm-label="translate['cms-password_reset-confirm_password']"
            :password-min-length-message="passwordMinLengthMessage"
            :password-mismatch-message="translate['cms-password_reset-error_password_mismatch']"
            @update:password="updatePasswordResetFormPassword"
            @update:password-confirm="updatePasswordResetFormPasswordConfirm"
          />
        </template>

        <template #success>
          <CmsPasswordResetSuccessStep
            :success-label="translate['cms-password_reset-success']"
            :start-over-label="translate['cms-password_reset-action_start_over']"
            :loading="passwordResetFormLoading"
            @start-over="resetPasswordResetForm"
          />
        </template>
      </CmsComponentOutlet>

      <CmsComponentOutlet
        v-if="passwordResetFormError"
        name="alert-error"
        class="cms-password-reset-form__error"
        role="alert"
        aria-live="polite"
        :props="{
          label: errorLabel
        }"
      />

      <CmsPasswordResetActions
        v-if="activeActionsStep"
        :step="activeActionsStep"
        :submit-label="submitLabel"
        :have-code-label="translate['cms-password_reset-action_have_code']"
        :resend-label="resendLabel"
        :resend-disabled="!!passwordResetFormResendWait"
        :loading="passwordResetFormLoading"
        @open-verify="openPasswordResetFormVerify"
        @resend="resendPasswordResetForm"
      />
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
