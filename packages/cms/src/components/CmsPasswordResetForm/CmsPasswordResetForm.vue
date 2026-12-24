<script setup lang="ts">
import { computed, watch } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import CmsComponentOutlet from '../CmsComponentOutlet.vue'
import CmsPasswordResetConfirmStep from './subcomponents/CmsPasswordResetConfirmStep.vue'
import CmsPasswordResetRequestStep from './subcomponents/CmsPasswordResetRequestStep.vue'
import CmsPasswordResetSuccessStep from './subcomponents/CmsPasswordResetSuccessStep.vue'
import CmsPasswordResetVerifyStep from './subcomponents/CmsPasswordResetVerifyStep.vue'
import { useCmsPasswordResetForm } from '../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormConfirm } from '../../composables/useCmsPasswordResetFormConfirm'
import { useCmsPasswordResetFormRequest } from '../../composables/useCmsPasswordResetFormRequest'
import { useCmsPasswordResetFormVerify } from '../../composables/useCmsPasswordResetFormVerify'
import { CmsPasswordResetFormStep } from '../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../types/cmsPasswordResetTypes'
import {
  CmsPasswordResetFormDefaults,
  type CmsPasswordResetFormEmits,
  type CmsPasswordResetFormProps,
  type CmsPasswordResetFormSlots
} from './types'

defineOptions({
  name: 'CmsPasswordResetForm'
})

const props = withDefaults(defineProps<CmsPasswordResetFormProps>(), CmsPasswordResetFormDefaults)
const emit = defineEmits<CmsPasswordResetFormEmits>()
defineSlots<CmsPasswordResetFormSlots>()

/** Reactive translations for password reset form labels, hints, and error messages / Реактивные переводы подписей, подсказок и сообщений об ошибках формы сброса пароля */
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
  'cms-password_reset-error_password_mismatch',
  'cms-password_reset-action_back',
  'cms-password_reset-error_request',
  'cms-password_reset-error_resend_locked',
  'cms-password_reset-error_verify',
  'cms-password_reset-error_confirm'
] as const)

/** Initializes provide/inject state for the form and its steps / Инициализирует provide/inject-состояние формы и её шагов */
const {
  passwordResetFormStep,
  passwordResetFormChannel,
  passwordResetFormError,
  passwordResetFormErrorKey,
  passwordResetFormLoading,
  isPasswordResetFormEmailChannel,
  isPasswordResetFormRequestStep,
  isPasswordResetFormVerifyStep,
  isPasswordResetFormConfirmStep,
  isPasswordResetFormSuccessStep,
  clearPasswordResetFormAlerts,
  updatePasswordResetFormChannel,
  forcePasswordResetFormStep
} = useCmsPasswordResetForm()

/** Init request step provider / Инициализация провайдера шага запроса */
const {
  passwordResetFormResendWait,
  clearPasswordResetRequestSent,
  submitPasswordResetRequestStep
} = useCmsPasswordResetFormRequest()

/** Init verify step provider / Инициализация провайдера шага проверки */
const {
  clearPasswordResetVerifyFields,
  submitPasswordResetVerifyStep
} = useCmsPasswordResetFormVerify()

/** Init confirm step provider / Инициализация провайдера шага подтверждения */
const {
  clearPasswordResetPasswords,
  submitPasswordResetConfirmStep
} = useCmsPasswordResetFormConfirm()

watch(
  () => props.step,
  (step) => {
    if (step) {
      forcePasswordResetFormStep(step)
    }
  },
  { immediate: true }
)

/**
 * Submits the active step and reports the saved password.
 *
 * Отправляет активный шаг и сообщает о сохранении пароля.
 * @param event Native submit event / Событие отправки формы
 */
const submitForm = async (event?: SubmitEvent): Promise<void> => {
  event?.preventDefault()

  if (passwordResetFormLoading.value) {
    return
  }

  if (isPasswordResetFormRequestStep.value) {
    await submitPasswordResetRequestStep()
    return
  }

  if (isPasswordResetFormVerifyStep.value) {
    await submitPasswordResetVerifyStep()
    return
  }

  if (isPasswordResetFormConfirmStep.value) {
    await submitPasswordResetConfirmStep()

    if (isPasswordResetFormSuccessStep.value) {
      emit('success')
    }
  }
}

/**
 * Returns to the previous step, or reports leaving the form from the first one.
 *
 * Возвращает на предыдущий шаг, а с первого сообщает о выходе из формы.
 */
const goBack = (): void => {
  if (passwordResetFormLoading.value) {
    return
  }

  if (isPasswordResetFormRequestStep.value) {
    emit('back')
    return
  }

  clearPasswordResetFormAlerts()

  if (isPasswordResetFormConfirmStep.value) {
    clearPasswordResetPasswords()
    passwordResetFormStep.value = CmsPasswordResetFormStep.verify
    return
  }

  if (isPasswordResetFormVerifyStep.value) {
    passwordResetFormStep.value = CmsPasswordResetFormStep.request
  }
}

/**
 * Returns to the first step and reports that the user left the success step.
 *
 * Возвращает на первый шаг и сообщает, что пользователь покинул шаг успеха.
 */
const goBackFromSuccess = (): void => {
  if (passwordResetFormLoading.value) {
    return
  }

  clearPasswordResetFormAlerts()
  clearPasswordResetPasswords()
  clearPasswordResetVerifyFields()
  clearPasswordResetRequestSent()
  passwordResetFormStep.value = CmsPasswordResetFormStep.request
  emit('back')
}

/** Localized channel switcher items / Локализованные элементы переключателя каналов */
const channelList = computed(() => [
  {
    label: translate.value['cms-password_reset-channel_email'],
    value: CmsPasswordResetChannel.email,
    disabled: passwordResetFormLoading.value
  },
  {
    label: translate.value['cms-password_reset-channel_sms'],
    value: CmsPasswordResetChannel.sms,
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

/** Error banner label / Текст баннера ошибки */
const errorLabel = computed(() => applyTemplate(
  translate.value[passwordResetFormErrorKey.value],
  { time: passwordResetFormResendWait.value }
))
</script>

<template>
  <CmsComponentOutlet
    ref="formElement"
    name="form"
    class="cms-password-reset-form"
    @submit="submitForm"
  >
    <CmsComponentOutlet
      v-if="!isPasswordResetFormSuccessStep"
      name="link"
      class="cms-password-reset-form__back"
      :props="{
        label: translate['cms-password_reset-action_back'],
        disabled: passwordResetFormLoading
      }"
      @click="goBack"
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
          <CmsPasswordResetRequestStep ref="requestStepElement" />
        </template>

        <template #verify>
          <CmsPasswordResetVerifyStep ref="verifyStepElement" />
        </template>

        <template #confirm>
          <CmsPasswordResetConfirmStep ref="confirmStepElement" />
        </template>

        <template #success>
          <CmsPasswordResetSuccessStep @start-over="goBackFromSuccess" />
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
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
