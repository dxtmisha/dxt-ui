<script setup lang="ts">
import { computed, watch } from 'vue'
import { ComponentStorageOutlet, useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../composables/useCmsPasswordReset'
import { useCmsPasswordResetForm } from '../../composables/useCmsPasswordResetForm/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStep } from '../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormSubmit } from '../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormSubmit'
import { useCmsPasswordResetFormValues } from '../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'
import { useCmsUser } from '../../composables/useCmsUser'

import CmsAuthenticatedWarning from '../CmsAuthenticatedWarning/CmsAuthenticatedWarning.vue'
import CmsPasswordResetFormStepConfirm from './subcomponents/CmsPasswordResetFormStepConfirm.vue'
import CmsPasswordResetFormStepRequest from './subcomponents/CmsPasswordResetFormStepRequest.vue'
import CmsPasswordResetFormStepSuccess from './subcomponents/CmsPasswordResetFormStepSuccess.vue'
import CmsPasswordResetFormStepVerifyCode from './subcomponents/CmsPasswordResetFormStepVerifyCode.vue'
import CmsPasswordResetFormStepVerifySent from './subcomponents/CmsPasswordResetFormStepVerifySent.vue'

import { CmsPasswordResetFormStep } from '../../types/user/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../types/user/cmsPasswordResetTypes'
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

/** Reactive translations for password reset form labels and step descriptions / Реактивные переводы подписей и описаний шагов формы сброса пароля */
const translate = useTranslateRef([
  'cms-password_reset-title',
  'cms-password_reset-description_request',
  'cms-password_reset-description_verify_email',
  'cms-password_reset-description_verify_sms',
  'cms-password_reset-description_confirm',
  'cms-password_reset-description_success',
  'cms-password_reset-action_back'
] as const)

/** Initializes provide/inject state for the form and its steps / Инициализирует provide/inject-состояние формы и её шагов */
useCmsPasswordResetForm()

const { isUserAuthenticated } = useCmsUser()
const { passwordResetLoading } = useCmsPasswordReset()
const {
  passwordResetFormStep,
  isPasswordResetFormStepVerify,
  prevPasswordResetFormStep,
  setPasswordResetFormStep
} = useCmsPasswordResetFormStep()
const {
  passwordResetFormChannel,
  isPasswordResetFormChannelAvailable
} = useCmsPasswordResetFormChannel()
const {
  passwordResetFormSuccess,
  passwordResetFormBack,
  updatePasswordResetFormBack
} = useCmsPasswordResetFormValues()
const { submitPasswordResetForm } = useCmsPasswordResetFormSubmit()

watch(passwordResetFormSuccess, (success) => {
  if (success) {
    emit('success')
  }
})

watch(passwordResetFormBack, (back) => {
  if (back) {
    emit('back')
    updatePasswordResetFormBack(false)
  }
})

watch(
  () => props.step,
  (step) => {
    if (step) {
      setPasswordResetFormStep(step)
    }
  },
  { immediate: true }
)

/**
 * Cancels native form submission and submits the active step (button click or Enter).
 *
 * Отменяет нативную отправку формы и отправляет активный шаг (клик по кнопке или Enter).
 * @param event Native submit event / Событие отправки формы
 */
const onSubmit = async (event: SubmitEvent): Promise<void> => {
  event.preventDefault()
  await submitPasswordResetForm()
}

/**
 * Returns to the first step, or reports leaving the form from the first one.
 *
 * Возвращает на первый шаг, а с первого сообщает о выходе из формы.
 */
const goBack = (): void => {
  if (passwordResetLoading.value) {
    return
  }

  if (passwordResetFormStep.value === CmsPasswordResetFormStep.request) {
    emit('back')
    return
  }

  prevPasswordResetFormStep()
}

/** Supporting section description matching the active step and channel / Описание секции для текущего шага и канала */
const sectionDescription = computed(() => {
  if (passwordResetFormStep.value === CmsPasswordResetFormStep.request) {
    return translate.value['cms-password_reset-description_request']
  }

  if (isPasswordResetFormStepVerify.value) {
    return passwordResetFormChannel.value === CmsPasswordResetChannel.email
      ? translate.value['cms-password_reset-description_verify_email']
      : translate.value['cms-password_reset-description_verify_sms']
  }

  if (passwordResetFormStep.value === CmsPasswordResetFormStep.confirm) {
    return translate.value['cms-password_reset-description_confirm']
  }

  return translate.value['cms-password_reset-description_success']
})
</script>

<template>
  <CmsAuthenticatedWarning
    v-if="isUserAuthenticated"
    class="cms-password-reset-form__warning"
  />
  <ComponentStorageOutlet
    v-else-if="isPasswordResetFormChannelAvailable"
    name="form"
    class="cms-password-reset-form"
    @submit="onSubmit"
  >
    <ComponentStorageOutlet
      v-if="passwordResetFormStep !== CmsPasswordResetFormStep.success"
      name="link"
      class="cms-password-reset-form__back"
      :props="{
        label: translate['cms-password_reset-action_back'],
        disabled: passwordResetLoading
      }"
      @click="goBack"
    />

    <ComponentStorageOutlet
      name="section"
      class="cms-password-reset-form__section"
      :props="{
        label: translate['cms-password_reset-title'],
        description: sectionDescription
      }"
    >
      <ComponentStorageOutlet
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
          <CmsPasswordResetFormStepRequest />
        </template>

        <template #verifySent>
          <CmsPasswordResetFormStepVerifySent />
        </template>

        <template #verifyCode>
          <CmsPasswordResetFormStepVerifyCode />
        </template>

        <template #confirm>
          <CmsPasswordResetFormStepConfirm />
        </template>

        <template #success>
          <CmsPasswordResetFormStepSuccess />
        </template>
      </ComponentStorageOutlet>
    </ComponentStorageOutlet>
  </ComponentStorageOutlet>
</template>

<style lang="scss"></style>
